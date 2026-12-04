import {
  COUNTRY,
  CURRENCY,
  DISTRICT,
  guessContainerType,
  guessCustomsFromPod,
  guessEntryPort,
  guessTransMode,
  guessWrap,
  lookup,
  lookupPort,
  UNIT,
} from "./codes";
import type { Declaration, DeliveryOrder, GoodsLine, HeadField, ParseResult, ParseWarning } from "./types";

function field(
  code: string,
  name: string,
  value: string,
  kind: HeadField["kind"],
  source: HeadField["source"],
): HeadField {
  return { code, name, value, kind, source };
}

function ymd(raw: string): string {
  const t = raw.trim();
  const iso = t.match(/(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})/);
  if (iso) return `${iso[1]}-${iso[2].padStart(2, "0")}-${iso[3].padStart(2, "0")}`;
  const dmy = t.match(/(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})/);
  if (dmy) {
    const months: Record<string, string> = {
      JAN: "01", FEB: "02", MAR: "03", APR: "04", MAY: "05", JUN: "06",
      JUL: "07", AUG: "08", SEP: "09", OCT: "10", NOV: "11", DEC: "12",
    };
    const m = months[dmy[2].slice(0, 3).toUpperCase()];
    if (m) return `${dmy[3]}-${m}-${dmy[1].padStart(2, "0")}`;
  }
  return t;
}

function pkgCount(packages: string, containers: DeliveryOrder["containers"]): string {
  const n = packages.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  if (n) return n[1];
  const sum = containers.reduce((acc, c) => acc + Number(c.pkgs || 0), 0);
  return sum ? String(sum) : "";
}

function chineseGoodsName(description: string): { name: string; model: string } {
  const skip = /发票|合同|AS PER|PO NO|HS HINT|HS CODE/i;
  const lines = description.split(/\n/).map((l) => l.trim()).filter((l) => l && !skip.test(l));
  const zh = lines.find((l) => /[\u4e00-\u9fff]{2,}/.test(l));
  const en = lines.find((l) => /[A-Za-z]{3,}/.test(l) && l !== zh);
  return {
    name: zh || en || lines[0] || "",
    model: lines.filter((l) => l !== zh).slice(0, 2).join("|"),
  };
}

export function emptyGoods(gNo = "1"): GoodsLine {
  return {
    gNo,
    contrItem: "",
    codeTs: "",
    gName: "",
    gModel: "",
    gQty: "",
    gUnit: "035",
    gUnitName: "千克",
    declPrice: "",
    declTotal: "",
    tradeCurr: "USD",
    tradeCurrName: "美元",
    qty1: "",
    unit1: "035",
    unit1Name: "千克",
    qty2: "",
    unit2: "",
    unit2Name: "",
    originCountry: "",
    originCountryName: "",
    destCountry: "CHN",
    destCountryName: "中国",
    districtCode: "31019",
    districtCodeName: "浦东新区",
    destCode: "310115",
    destCodeName: "浦东新区",
    dutyMode: "1",
    dutyModeName: "照章征税",
    source: "default",
  };
}

export function mapDoToDeclaration(d: DeliveryOrder): ParseResult {
  const warnings: ParseWarning[] = [];
  const customs = guessCustomsFromPod(`${d.pod} ${d.placeOfDelivery}`);
  const entry = guessEntryPort(`${d.pod} ${d.placeOfDelivery}`);
  const pol = lookupPort(d.pol);
  const originCountry = pol?.country ? lookup(COUNTRY, pol.country) : lookup(COUNTRY, d.pol);
  const wrap = guessWrap(d.packages, d.packageType);
  const trans = guessTransMode(d.freightTerm);
  const ieDate = ymd(d.eta);
  const goodsHint = chineseGoodsName(d.description);
  const qty = pkgCount(d.packages, d.containers);
  const unitGuess = /CARTON|CTN|箱/.test(d.packages.toUpperCase() + d.packageType.toUpperCase())
    ? lookup(UNIT, "件")
    : lookup(UNIT, "千克");

  if (!d.blNo) warnings.push({ code: "bl", message: "未识别提单号，提运单号需手工补录" });
  if (!d.vessel) warnings.push({ code: "vessel", message: "未识别船名" });
  if (!d.consignee) warnings.push({ code: "consignee", message: "未识别境内收货人" });
  if (!goodsHint.name) warnings.push({ code: "goods", message: "未识别货名，表体需手工补录" });
  if (!d.grossWeight) warnings.push({ code: "gw", message: "未识别毛重" });

  const head: Declaration["head"] = {
    customMaster: field("customMaster", "申报地海关", `${customs.code}\u0009${customs.name}`, "required", "derived"),
    customMasterCode: field("customMasterCode", "申报地海关代码", customs.code, "required", "derived"),
    customMasterName: field("customMasterName", "申报地海关名称", customs.name, "required", "derived"),
    decStatus: field("decStatus", "申报状态", "暂存", "system", "default"),
    cusCiqNo: field("cusCiqNo", "统一编号", "", "system", "default"),
    preEntryId: field("preEntryId", "预录入编号", "", "system", "default"),
    entryId: field("entryId", "海关编号", "", "system", "default"),
    iEPort: field("iEPort", "进境关别", `${customs.code}\u0009${customs.name}`, "required", "derived"),
    iEPortCode: field("iEPortCode", "进境关别代码", customs.code, "required", "derived"),
    iEPortName: field("iEPortName", "进境关别名称", customs.name, "required", "derived"),
    manualNo: field("manualNo", "备案号", "", "optional", "default"),
    contrNo: field("contrNo", "合同协议号", d.extra.contractNo || "", "optional", d.extra.contractNo ? "do" : "default"),
    iEDate: field("iEDate", "进口日期", ieDate, "required", d.eta ? "do" : "default"),
    dDate: field("dDate", "申报日期", "", "system", "default"),
    rcvgdTradeScc: field("rcvgdTradeScc", "境内收货人社会信用代码", d.consigneeScc, "required", d.consigneeScc ? "do" : "default"),
    rcvgdTradeCode: field("rcvgdTradeCode", "境内收货人海关代码", "", "optional", "default"),
    rcvgdCiqCode: field("rcvgdCiqCode", "境内收货人检验检疫编码", "", "optional", "default"),
    consigneeCname: field("consigneeCname", "境内收货人名称", d.consignee, "required", d.consignee ? "do" : "default"),
    consignorCode: field("consignorCode", "境外发货人代码", "", "optional", "default"),
    consignorEname: field("consignorEname", "境外发货人", d.shipper, "required", d.shipper ? "do" : "default"),
    ownerScc: field("ownerScc", "消费使用单位社会信用代码", d.consigneeScc, "required", d.consigneeScc ? "do" : "derived"),
    ownerCode: field("ownerCode", "消费使用单位海关代码", "", "optional", "default"),
    ownerCiqCode: field("ownerCiqCode", "消费使用单位检验检疫编码", "", "optional", "default"),
    ownerName: field("ownerName", "消费使用单位", d.consignee, "required", d.consignee ? "do" : "default"),
    agentScc: field("agentScc", "申报单位社会信用代码", d.consigneeScc, "required", d.consigneeScc ? "derived" : "default"),
    agentCode: field("agentCode", "申报单位海关代码", "", "optional", "default"),
    agentCiqCode: field("agentCiqCode", "申报单位检验检疫编码", "", "optional", "default"),
    agentName: field("agentName", "申报单位", d.consignee ? `${d.consignee}（自理）` : "", "required", d.consignee ? "derived" : "default"),
    trafMode: field("trafMode", "运输方式", "2\u0009水路运输", "required", "derived"),
    trafModeCode: field("trafModeCode", "运输方式代码", "2", "required", "derived"),
    trafModeName: field("trafModeName", "运输方式名称", "水路运输", "required", "derived"),
    trafName: field("trafName", "运输工具名称", d.vessel, "optional", d.vessel ? "do" : "default"),
    voyageNo: field("voyageNo", "航次号", d.voyage, "optional", d.voyage ? "do" : "default"),
    billNo: field("billNo", "提运单号", d.blNo, "optional", d.blNo ? "do" : "default"),
    supvMode: field("supvMode", "监管方式", "0110\u0009一般贸易", "required", "default"),
    supvModeCode: field("supvModeCode", "监管方式代码", "0110", "required", "default"),
    supvModeName: field("supvModeName", "监管方式名称", "一般贸易", "required", "default"),
    cutMode: field("cutMode", "征免性质", "101\u0009一般征税", "optional", "default"),
    cutModeCode: field("cutModeCode", "征免性质代码", "101", "optional", "default"),
    cutModeName: field("cutModeName", "征免性质名称", "一般征税", "optional", "default"),
    licenseNo: field("licenseNo", "许可证号", "", "optional", "default"),
    tradeCountry: field("tradeCountry", "启运国(地区)", originCountry ? `${originCountry.code}\u0009${originCountry.name}` : "", "required", originCountry ? "derived" : "default"),
    tradeCountryCode: field("tradeCountryCode", "启运国(地区)代码", originCountry?.code ?? "", "required", originCountry ? "derived" : "default"),
    tradeCountryName: field("tradeCountryName", "启运国(地区)名称", originCountry?.name ?? "", "required", originCountry ? "derived" : "default"),
    distinatePort: field("distinatePort", "经停港", pol ? `${pol.code}\u0009${pol.name}` : d.pol, "required", pol ? "derived" : d.pol ? "do" : "default"),
    distinatePortCode: field("distinatePortCode", "经停港代码", pol?.code ?? "", "required", pol ? "derived" : "default"),
    distinatePortName: field("distinatePortName", "经停港名称", pol?.name ?? d.pol, "required", pol ? "derived" : d.pol ? "do" : "default"),
    transMode: field("transMode", "成交方式", `${trans.code}\u0009${trans.name}`, "required", d.freightTerm ? "derived" : "default"),
    transModeCode: field("transModeCode", "成交方式代码", trans.code, "required", d.freightTerm ? "derived" : "default"),
    transModeName: field("transModeName", "成交方式名称", trans.name, "required", d.freightTerm ? "derived" : "default"),
    feeMark: field("feeMark", "运费标记", "", "optional", "default"),
    feeRate: field("feeRate", "运费/率", "", "optional", "default"),
    feeCurr: field("feeCurr", "运费币制", "", "optional", "default"),
    insurMark: field("insurMark", "保险费标记", "", "optional", "default"),
    insurRate: field("insurRate", "保险费/率", "", "optional", "default"),
    insurCurr: field("insurCurr", "保险费币制", "", "optional", "default"),
    otherMark: field("otherMark", "杂费标记", "", "optional", "default"),
    otherRate: field("otherRate", "杂费/率", "", "optional", "default"),
    otherCurr: field("otherCurr", "杂费币制", "", "optional", "default"),
    packNo: field("packNo", "件数", qty, "required", qty ? "do" : "default"),
    wrapType: field("wrapType", "包装种类", `${wrap.code}\u0009${wrap.name}`, "required", "derived"),
    wrapTypeCode: field("wrapTypeCode", "包装种类代码", wrap.code, "required", "derived"),
    wrapTypeName: field("wrapTypeName", "包装种类名称", wrap.name, "required", "derived"),
    grossWt: field("grossWt", "毛重(KG)", d.grossWeight, "required", d.grossWeight ? "do" : "default"),
    netWt: field("netWt", "净重(KG)", d.netWeight, "required", d.netWeight ? "do" : "default"),
    tradeNation: field("tradeNation", "贸易国别(地区)", originCountry ? `${originCountry.code}\u0009${originCountry.name}` : "", "required", originCountry ? "derived" : "default"),
    tradeNationCode: field("tradeNationCode", "贸易国别(地区)代码", originCountry?.code ?? "", "required", originCountry ? "derived" : "default"),
    tradeNationName: field("tradeNationName", "贸易国别(地区)名称", originCountry?.name ?? "", "required", originCountry ? "derived" : "default"),
    containerQty: field("containerQty", "集装箱数", String(d.containers.length || ""), "system", d.containers.length ? "derived" : "default"),
    attaDocu: field("attaDocu", "随附单证", "", "system", "default"),
    entryPort: field("entryPort", "入境口岸", `${entry.code}\u0009${entry.name}`, "required", "derived"),
    entryPortCode: field("entryPortCode", "入境口岸代码", entry.code, "required", "derived"),
    entryPortName: field("entryPortName", "入境口岸名称", entry.name, "required", "derived"),
    goodsPlace: field("goodsPlace", "货物存放地点", d.placeOfDelivery, "required", d.placeOfDelivery ? "do" : "default"),
    despPort: field("despPort", "启运港", pol ? `${pol.code}\u0009${pol.name}` : d.pol, "required", pol ? "derived" : d.pol ? "do" : "default"),
    despPortCode: field("despPortCode", "启运港代码", pol?.code ?? "", "required", pol ? "derived" : "default"),
    despPortName: field("despPortName", "启运港名称", pol?.name ?? d.pol, "required", pol ? "derived" : d.pol ? "do" : "default"),
    declType: field("declType", "报关单类型", "M\u0009通关无纸化", "required", "default"),
    noteS: field("noteS", "备注", d.doNo ? `DO:${d.doNo}${d.hblNo ? ` HBL:${d.hblNo}` : ""}` : "", "optional", "derived"),
    markNo: field("markNo", "标记唛码", d.marks || "N/M", "required", "do"),
    promiseItems: field("promiseItems", "价格说明", "特殊关系确认:否; 价格影响确认:否; 支付特许权使用费确认:否", "optional", "default"),
    selfPay: field("selfPay", "自报自缴", "", "optional", "default"),
    declTypeList: field("declTypeList", "清单类型", "", "optional", "default"),
  };

  const currency = lookup(CURRENCY, "USD")!;
  const goods: GoodsLine[] = [
    {
      ...emptyGoods("1"),
      codeTs: d.extra.hsCode || "",
      gName: goodsHint.name,
      gModel: goodsHint.model,
      gQty: qty,
      gUnit: unitGuess?.code ?? "011",
      gUnitName: unitGuess?.name ?? "件",
      qty1: d.netWeight,
      unit1: "035",
      unit1Name: "千克",
      tradeCurr: currency.code,
      tradeCurrName: currency.name,
      originCountry: originCountry?.code ?? "",
      originCountryName: originCountry?.name ?? "",
      destCountry: "CHN",
      destCountryName: "中国",
      districtCode: DISTRICT[0].code,
      districtCodeName: DISTRICT[0].name,
      source: goodsHint.name ? "do" : "default",
    },
  ];

  const containers = d.containers.map((c) => {
    const typ = guessContainerType(c.size, c.type);
    return {
      containerNo: c.no,
      containerMd: typ.code,
      containerMdName: typ.name,
      lclFlag: d.containers.length > 1 && Number(qty) > 0 ? "0" : "0",
      goodsNo: "1",
      weight: c.weight || d.grossWeight,
      source: "do" as const,
    };
  });

  if (containers.length) {
    head.containerQty.value = String(containers.length);
    head.containerQty.source = "derived";
  }

  const declaration: Declaration = {
    ieFlag: "I",
    head,
    goods,
    containers,
    attachments: [],
    rawDoText: d.rawText,
    sourceFile: d.fileName,
  };

  return { do: d, declaration, warnings };
}

export function setHead(decl: Declaration, key: string, value: string): Declaration {
  const current = decl.head[key];
  if (!current) return decl;
  return {
    ...decl,
    head: {
      ...decl.head,
      [key]: { ...current, value, source: "user" },
    },
  };
}

export function requiredMissing(decl: Declaration): string[] {
  return Object.values(decl.head)
    .filter((f) => f.kind === "required" && !String(f.value).trim())
    .map((f) => f.name);
}
