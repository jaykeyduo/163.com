import * as XLSX from "xlsx";
import { emptyGoods } from "./mapToDeclaration";
import type { ContainerLine, Declaration, GoodsLine, HeadField } from "./types";
import { worksheetToText } from "./parseDo";

const HEAD_ORDER: Array<keyof Declaration["head"] | string> = [
  "customMasterCode",
  "customMasterName",
  "decStatus",
  "cusCiqNo",
  "preEntryId",
  "entryId",
  "iEPortCode",
  "iEPortName",
  "manualNo",
  "contrNo",
  "iEDate",
  "dDate",
  "rcvgdTradeScc",
  "rcvgdTradeCode",
  "rcvgdCiqCode",
  "consigneeCname",
  "consignorCode",
  "consignorEname",
  "ownerScc",
  "ownerCode",
  "ownerCiqCode",
  "ownerName",
  "agentScc",
  "agentCode",
  "agentCiqCode",
  "agentName",
  "trafModeCode",
  "trafModeName",
  "trafName",
  "voyageNo",
  "billNo",
  "supvModeCode",
  "supvModeName",
  "cutModeCode",
  "cutModeName",
  "licenseNo",
  "tradeCountryCode",
  "tradeCountryName",
  "distinatePortCode",
  "distinatePortName",
  "transModeCode",
  "transModeName",
  "feeMark",
  "feeRate",
  "feeCurr",
  "insurMark",
  "insurRate",
  "insurCurr",
  "otherMark",
  "otherRate",
  "otherCurr",
  "packNo",
  "wrapTypeCode",
  "wrapTypeName",
  "grossWt",
  "netWt",
  "tradeNationCode",
  "tradeNationName",
  "containerQty",
  "attaDocu",
  "entryPortCode",
  "entryPortName",
  "goodsPlace",
  "despPortCode",
  "despPortName",
  "declType",
  "noteS",
  "markNo",
  "promiseItems",
  "selfPay",
];

const GOODS_HEADERS = [
  "项号",
  "备案序号",
  "商品编号",
  "商品名称",
  "规格型号",
  "成交数量",
  "成交计量单位代码",
  "成交计量单位",
  "单价",
  "总价",
  "币制代码",
  "币制",
  "法定第一数量",
  "法定第一计量单位代码",
  "法定第一计量单位",
  "法定第二数量",
  "法定第二计量单位代码",
  "法定第二计量单位",
  "原产国代码",
  "原产国(地区)",
  "最终目的国代码",
  "最终目的国(地区)",
  "境内目的地代码",
  "境内目的地",
  "目的地代码",
  "目的地",
  "征免方式代码",
  "征免方式",
];

function goodsToRow(g: GoodsLine): string[] {
  return [
    g.gNo, g.contrItem, g.codeTs, g.gName, g.gModel, g.gQty, g.gUnit, g.gUnitName,
    g.declPrice, g.declTotal, g.tradeCurr, g.tradeCurrName, g.qty1, g.unit1, g.unit1Name,
    g.qty2, g.unit2, g.unit2Name, g.originCountry, g.originCountryName, g.destCountry,
    g.destCountryName, g.districtCode, g.districtCodeName, g.destCode, g.destCodeName,
    g.dutyMode, g.dutyModeName,
  ];
}

function rowToGoods(row: Record<string, string>, index: number): GoodsLine {
  const g = emptyGoods(String(index + 1));
  const get = (...keys: string[]) => {
    for (const key of keys) {
      const v = row[key];
      if (v !== undefined && v !== "") return String(v);
    }
    return "";
  };
  g.gNo = get("项号", "gNo") || g.gNo;
  g.contrItem = get("备案序号", "contrItem");
  g.codeTs = get("商品编号", "codeTs");
  g.gName = get("商品名称", "gName");
  g.gModel = get("规格型号", "gModel");
  g.gQty = get("成交数量", "gQty");
  g.gUnit = get("成交计量单位代码", "gUnit") || g.gUnit;
  g.gUnitName = get("成交计量单位", "gUnitName") || g.gUnitName;
  g.declPrice = get("单价", "declPrice");
  g.declTotal = get("总价", "declTotal");
  g.tradeCurr = get("币制代码", "tradeCurr") || g.tradeCurr;
  g.tradeCurrName = get("币制", "tradeCurrName") || g.tradeCurrName;
  g.qty1 = get("法定第一数量", "qty1");
  g.unit1 = get("法定第一计量单位代码", "unit1") || g.unit1;
  g.unit1Name = get("法定第一计量单位", "unit1Name") || g.unit1Name;
  g.qty2 = get("法定第二数量", "qty2");
  g.unit2 = get("法定第二计量单位代码", "unit2");
  g.unit2Name = get("法定第二计量单位", "unit2Name");
  g.originCountry = get("原产国代码", "originCountry") || g.originCountry;
  g.originCountryName = get("原产国(地区)", "originCountryName") || g.originCountryName;
  g.destCountry = get("最终目的国代码", "destCountry") || g.destCountry;
  g.destCountryName = get("最终目的国(地区)", "destCountryName") || g.destCountryName;
  g.districtCode = get("境内目的地代码", "districtCode") || g.districtCode;
  g.districtCodeName = get("境内目的地", "districtCodeName") || g.districtCodeName;
  g.destCode = get("目的地代码", "destCode") || g.destCode;
  g.destCodeName = get("目的地", "destCodeName") || g.destCodeName;
  g.dutyMode = get("征免方式代码", "dutyMode") || g.dutyMode;
  g.dutyModeName = get("征免方式", "dutyModeName") || g.dutyModeName;
  g.source = "excel";
  return g;
}

export function declarationToWorkbook(decl: Declaration): XLSX.WorkBook {
  const wb = XLSX.utils.book_new();
  const headRows: Array<Array<string>> = [["字段代码", "中文名称", "值", "填制", "来源"]];
  for (const key of HEAD_ORDER) {
    const f = decl.head[key];
    if (!f) continue;
    const kind = f.kind === "required" ? "必填" : f.kind === "system" ? "返填" : "选填";
    headRows.push([f.code, f.name, f.value, kind, f.source]);
  }
  const wsHead = XLSX.utils.aoa_to_sheet(headRows);
  wsHead["!cols"] = [{ wch: 22 }, { wch: 28 }, { wch: 42 }, { wch: 8 }, { wch: 10 }];
  XLSX.utils.book_append_sheet(wb, wsHead, "表头");

  const goodsRows = [GOODS_HEADERS, ...decl.goods.map(goodsToRow)];
  const wsGoods = XLSX.utils.aoa_to_sheet(goodsRows);
  wsGoods["!cols"] = GOODS_HEADERS.map(() => ({ wch: 14 }));
  XLSX.utils.book_append_sheet(wb, wsGoods, "表体");

  const boxRows = [
    ["集装箱号", "规格", "规格名称", "拼箱标识", "商品项号关系", "箱货重量"],
    ...decl.containers.map((c) => [c.containerNo, c.containerMd, c.containerMdName, c.lclFlag, c.goodsNo, c.weight]),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(boxRows), "集装箱");

  const raw = [["原始DO文件", decl.sourceFile], ["原始摘录"], [decl.rawDoText]];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(raw), "原始摘录");

  const note = [
    ["说明"],
    ["本工作簿由提货单转报关单草单工具生成，字段名称对齐中国国际贸易单一窗口进口报关单申报。"],
    ["黄底必填项对应表头「填制=必填」。商品编号、单价、总价、申报单位等通常需在本表补全后再导入生成草单。"],
    ["导入时请保留「表头」「表体」「集装箱」三个工作表名称。"],
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(note), "说明");
  return wb;
}

export function workbookToArrayBuffer(wb: XLSX.WorkBook): ArrayBuffer {
  return XLSX.write(wb, { type: "array", bookType: "xlsx" }) as ArrayBuffer;
}

export function isDeclarationWorkbook(wb: XLSX.WorkBook): boolean {
  return wb.SheetNames.includes("表头") && wb.SheetNames.includes("表体");
}

function sheetToAoa(wb: XLSX.WorkBook, name: string): string[][] {
  const sheet = wb.Sheets[name];
  if (!sheet) return [];
  return XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: "" }) as string[][];
}

export function workbookToLooseText(wb: XLSX.WorkBook): string {
  const parts: string[] = [];
  for (const name of wb.SheetNames) {
    parts.push(`# ${name}`);
    parts.push(worksheetToText(sheetToAoa(wb, name)));
  }
  return parts.join("\n");
}

export function workbookToDeclaration(wb: XLSX.WorkBook, fallback: Declaration): Declaration {
  const headAoa = sheetToAoa(wb, "表头");
  const head: Record<string, HeadField> = { ...fallback.head };
  for (const row of headAoa.slice(1)) {
    const code = (row[0] ?? "").trim();
    const name = (row[1] ?? "").trim();
    const value = (row[2] ?? "").trim();
    if (!code) continue;
    const existing = Object.values(head).find((f) => f.code === code || f.name === name);
    if (existing) {
      const key = Object.keys(head).find((k) => head[k] === existing);
      if (key) head[key] = { ...existing, value, source: "excel" };
    }
  }

  const goodsSheet = wb.Sheets["表体"];
  const goodsJson = goodsSheet
    ? (XLSX.utils.sheet_to_json(goodsSheet, { defval: "", raw: false }) as Record<string, string>[])
    : [];
  const goods = goodsJson
    .map((row, i) => rowToGoods(row, i))
    .filter((g) => g.gName || g.codeTs || g.gQty);

  const boxAoa = sheetToAoa(wb, "集装箱");
  const containers: ContainerLine[] = boxAoa.slice(1).filter((r) => r[0]).map((r) => ({
    containerNo: r[0] ?? "",
    containerMd: r[1] ?? "",
    containerMdName: r[2] ?? "",
    lclFlag: r[3] ?? "0",
    goodsNo: r[4] ?? "1",
    weight: r[5] ?? "",
    source: "excel",
  }));

  if (containers.length) {
    head.containerQty = { ...head.containerQty, value: String(containers.length), source: "excel" };
  }

  return {
    ...fallback,
    head,
    goods: goods.length ? goods : fallback.goods,
    containers: containers.length ? containers : fallback.containers,
  };
}

export function parseWorkbookFile(data: ArrayBuffer): XLSX.WorkBook {
  return XLSX.read(data, { type: "array" });
}
