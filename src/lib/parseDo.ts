import type { DeliveryOrder } from "./types";

const ISO6346 = /\b([A-Z]{3}[UJZ]\d{7})\b/g;

export function isIso6346(id: string): boolean {
  return /^[A-Z]{3}[UJZ]\d{7}$/.test(id);
}

function clean(value: string): string {
  return value
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim()
    .replace(/^[:：\-–—]+/, "")
    .trim();
}

function takeLine(text: string, patterns: RegExp[]): string {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) {
      const value = clean(match[1].split(/\n/)[0] ?? "");
      if (value && value !== "-" && value.toUpperCase() !== "N/A") return value;
    }
  }
  return "";
}

function takeBlock(text: string, header: RegExp, stop: RegExp): string {
  const match = text.match(header);
  if (!match || match.index === undefined) return "";
  const start = match.index + match[0].length;
  const rest = text.slice(start);
  const endMatch = rest.search(stop);
  const body = endMatch >= 0 ? rest.slice(0, endMatch) : rest.slice(0, 400);
  return clean(body.replace(/^[\s:：]+/, ""));
}

function firstNumber(value: string): string {
  const match = value.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return match ? match[1] : "";
}

function extractScc(text: string): string {
  const match = text.match(/\b(\d{18}|[0-9A-Z]{18})\b/);
  return match ? match[1] : "";
}

function parseContainers(text: string): DeliveryOrder["containers"] {
  const found = new Map<string, DeliveryOrder["containers"][number]>();
  const lines = text.split(/\n/);
  for (const line of lines) {
    ISO6346.lastIndex = 0;
    const nos = [...line.matchAll(ISO6346)].map((m) => m[1]).filter(isIso6346);
    if (nos.length === 0) continue;
    for (const no of nos) {
      const rest = line.replace(no, " ");
      const tokens = rest.trim().split(/\s+/).filter(Boolean);
      const nums = tokens.map((t) => t.replace(/,/g, "")).filter((t) => /^\d+(?:\.\d+)?$/.test(t));
      const seal =
        takeLine(line, [
          /SEAL(?:\s*NO\.?)?\s*[:：]?\s*([A-Z0-9\-]+)/i,
          /铅封\s*[:：]?\s*([A-Z0-9\-]+)/,
        ]) ||
        (line.match(new RegExp(`${no}\\s+([A-Z]{1,3}\\d{4,})`))?.[1] ?? "");
      const sizeMatch = line.match(/\b(20|40|45)\s*['′]?\s*(GP|HC|HQ|RF|RH|OT|FR|TK)?\b/i);
      const pkgs = nums.length >= 3 ? nums[0] : takeLine(line, [/(\d+)\s*(?:CTN|CARTON|PKG|PKGS|CARTONS|箱|件)/i]);
      const gw = nums.length >= 3 ? nums[1] : takeLine(line, [/(\d+(?:\.\d+)?)\s*(?:KGS|KG)/i]);
      found.set(no, {
        no,
        seal: clean(seal),
        size: sizeMatch ? `${sizeMatch[1]}${sizeMatch[2] ? sizeMatch[2].toUpperCase() : ""}` : found.get(no)?.size ?? "",
        type: sizeMatch?.[2]?.toUpperCase() ?? found.get(no)?.type ?? "",
        weight: firstNumber(gw) || found.get(no)?.weight || "",
        pkgs: firstNumber(pkgs) || found.get(no)?.pkgs,
      });
    }
  }
  if (found.size === 0) {
    ISO6346.lastIndex = 0;
    for (const match of text.matchAll(ISO6346)) {
      if (!isIso6346(match[1])) continue;
      found.set(match[1], { no: match[1], seal: "", size: "", type: "", weight: "" });
    }
  }
  return [...found.values()];
}

export function parseDeliveryOrderText(text: string, fileName = "pasted.txt"): DeliveryOrder {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\u3000/g, " ");

  const blNo = takeLine(normalized, [
    /B\/L\s*(?:NO\.?|NUMBER|#)?\s*(?:\(MBL\))?\s*[:：]\s*([A-Z0-9]+)/i,
    /MBL\s*(?:NO\.?|NUMBER|#)?\s*[:：]\s*([A-Z0-9]+)/i,
    /提单(?:号|号码)?\s*[:：]\s*([A-Z0-9]+)/,
    /主提单\s*[:：]\s*([A-Z0-9]+)/,
    /提运单号\s*[:：]\s*([A-Z0-9]+)/,
  ]);
  const hblNo = takeLine(normalized, [
    /HBL\s*(?:NO\.?|NUMBER|#)?\s*[:：]\s*([A-Z0-9\-]+)/i,
    /分提单\s*[:：]\s*([A-Z0-9\-]+)/,
    /HOUSE\s*B\/L\s*[:：]\s*([A-Z0-9\-]+)/i,
  ]);
  const mblNo = takeLine(normalized, [
    /MBL\s*(?:NO\.?|NUMBER|#)?\s*[:：]\s*([A-Z0-9]+)/i,
    /主提单\s*[:：]\s*([A-Z0-9]+)/,
  ]) || blNo;

  const vessel = takeLine(normalized, [
    /VESSEL(?:\s*NAME)?\s*[:：]\s*([^\n]+)/i,
    /船名\s*[:：]\s*([^\n]+)/,
    /VSL\s*[:：]\s*([^\n]+)/i,
    /运输工具(?:名称)?\s*[:：]\s*([^\n]+)/,
  ]);
  const voyage = takeLine(normalized, [
    /VOY(?:AGE)?(?:\s*NO\.?)?\s*[:：]\s*([A-Z0-9]+)/i,
    /航次(?:号)?\s*[:：]\s*([A-Z0-9]+)/,
  ]);

  const pol = takeLine(normalized, [
    /PORT\s*OF\s*LOADING\s*[:：]\s*([^\n]+)/i,
    /装货港\s*[:：]\s*([^\n]+)/,
    /启运港\s*[:：]\s*([^\n]+)/,
    /POL\s*[:：]\s*([^\n]+)/i,
  ]);
  const pod = takeLine(normalized, [
    /PORT\s*OF\s*DISCHARGE\s*[:：]\s*([^\n]+)/i,
    /卸货港\s*[:：]\s*([^\n]+)/,
    /目的港\s*[:：]\s*([^\n]+)/,
    /POD\s*[:：]\s*([^\n]+)/i,
  ]);
  const placeOfDelivery = takeLine(normalized, [
    /PLACE\s*OF\s*DELIVERY\s*[:：]\s*([^\n]+)/i,
    /交货地\s*[:：]\s*([^\n]+)/,
    /货物存放地点\s*[:：]\s*([^\n]+)/,
    /PLACE\s*OF\s*CARGO\s*[:：]\s*([^\n]+)/i,
  ]);

  const shipper = takeBlock(
    normalized,
    /SHIPPER\s*[:：]?\s*/i,
    /\n\s*(CONSIGNEE|NOTIFY|收货人|通知人|VESSEL|B\/L)/i,
  );
  const consigneeBlock = takeBlock(
    normalized,
    /CONSIGNEE\s*[:：]?\s*/i,
    /\n\s*(NOTIFY|通知人|MARKS|VESSEL|DESCRIPTION|箱号|CONTAINER)/i,
  );
  const notify = takeBlock(
    normalized,
    /NOTIFY(?:\s*PARTY)?\s*[:：]?\s*/i,
    /\n\s*(MARKS|DESCRIPTION|CONTAINER|VESSEL|箱号)/i,
  );

  const marks = takeLine(normalized, [
    /MARKS?\s*(?:&|AND)?\s*(?:NOS?|NUMBERS?)?\s*[:：]\s*([^\n]+)/i,
    /唛头\s*[:：]\s*([^\n]+)/,
    /标记唛码\s*[:：]\s*([^\n]+)/,
  ]);

  const description = takeBlock(
    normalized,
    /DESCRIPTION\s*OF\s*GOODS\s*[:：]?\s*/i,
    /\n\s*(PARTICULARS|CONTAINER|TOTAL|PACKAGES|GROSS|Please deliver)/i,
  ) || takeLine(normalized, [/货名\s*[:：]\s*([^\n]+)/, /品名\s*[:：]\s*([^\n]+)/, /货物描述\s*[:：]\s*([^\n]+)/]);

  const packages = takeLine(normalized, [
    /PACKAGES?\s*[:：]\s*([^\n]+)/i,
    /件数\s*[:：]\s*([^\n]+)/,
    /TOTAL\s*PKGS?\s*[:：]\s*([^\n]+)/i,
    /(\d+)\s*(CARTONS?|CTNS?|PKGS?|PACKAGES?|木箱|纸箱|托盘)/i,
  ]);
  const packageType = takeLine(packages, [/(CARTONS?|CTNS?|PKGS?|PALLETS?|CASES?|BAGS?|纸箱|木箱|托盘|包)/i]) || packages;

  const grossWeight = firstNumber(
    takeLine(normalized, [
      /GROSS\s*WEIGHT\s*[:：]\s*([^\n]+)/i,
      /G\.?\s*W\.?\s*[:：]\s*([^\n]+)/i,
      /毛重\s*[:：]?\s*([^\n]+)/,
    ]),
  );
  const netWeight = firstNumber(
    takeLine(normalized, [
      /NET\s*WEIGHT\s*[:：]\s*([^\n]+)/i,
      /N\.?\s*W\.?\s*[:：]\s*([^\n]+)/i,
      /净重\s*[:：]?\s*([^\n]+)/,
    ]),
  );
  const measurement = firstNumber(
    takeLine(normalized, [
      /MEAS(?:UREMENT)?\s*[:：]\s*([^\n]+)/i,
      /体积\s*[:：]\s*([^\n]+)/,
      /尺码\s*[:：]\s*([^\n]+)/,
    ]),
  );

  const freightTerm = takeLine(normalized, [
    /FREIGHT\s*(?:TERM|PREPAID|COLLECT)?\s*[:：]\s*([A-Z&\/]+)/i,
    /成交方式\s*[:：]\s*([^\n]+)/,
    /\b(CIF|CFR|CNF|C&F|FOB|EXW|FCA|CIP)\b/i,
  ]);

  const doNo = takeLine(normalized, [
    /D\/?O\s*(?:NO\.?|NUMBER|#)?\s*[:：]\s*([A-Z0-9\-]+)/i,
    /提货单(?:号|号码)?\s*[:：]\s*([A-Z0-9\-]+)/,
  ]);
  const doDate = takeLine(normalized, [
    /(?:DO\s*)?DATE\s*[:：]\s*([^\n]+)/i,
    /签发日期\s*[:：]\s*([^\n]+)/,
    /日期\s*[:：]\s*([^\n]+)/,
  ]);
  const eta = takeLine(normalized, [/ETA\s*[:：]\s*([^\n]+)/i, /预抵\s*[:：]\s*([^\n]+)/, /到港日期\s*[:：]\s*([^\n]+)/]);
  const contractNo = takeLine(normalized, [
    /CONTRACT\s*(?:NO\.?|NUMBER)?\s*[:：]\s*([^\n]+)/i,
    /合同(?:协议)?号?\s*[:：]\s*([^\n]+)/,
    /PO\s*NO\.?\s*[:：]\s*([^\n]+)/i,
  ]);
  const hsRaw = takeLine(normalized, [
    /HS(?:\s*CODE|\s*HINT|\s*NO\.?)?\s*[:：]?\s*(\d{4,10}(?:\.\d{2})?)/i,
    /(?:商品编号|税号|HS编码)\s*[:：]\s*(\d{4,10}(?:\.\d{2})?)/,
  ]);
  const hsCode = hsRaw.replace(/\D/g, "").padEnd(10, "0").slice(0, 10);

  const consigneeScc = extractScc(consigneeBlock) || extractScc(normalized);
  const consigneeName = consigneeBlock
    .split(/\n/)
    .map(clean)
    .find((line) => /[\u4e00-\u9fff]{4,}/.test(line) && !/信用代码|地址/.test(line)) || consigneeBlock.split(/\n/)[0] || "";

  const shipperName = shipper
    .split(/\n/)
    .map(clean)
    .find((line) => line.length > 3 && !/SHIPPER/i.test(line)) || shipper;

  return {
    rawText: text,
    fileName,
    doNo,
    doDate,
    blNo: blNo || mblNo,
    mblNo: mblNo || blNo,
    hblNo,
    vessel: vessel.replace(/\s+VOY.*$/i, "").trim(),
    voyage,
    pol,
    pod,
    placeOfDelivery,
    shipper: shipperName,
    consignee: consigneeName,
    consigneeScc,
    notify: notify.toUpperCase().includes("SAME") ? consigneeName : notify,
    marks: marks || "N/M",
    description,
    packages,
    packageType,
    grossWeight,
    netWeight,
    measurement,
    freightTerm,
    eta,
    containers: parseContainers(normalized),
    extra: {
      contractNo,
      hsCode: hsCode.replace(/0{10}/, "") ? hsCode : "",
    },
  };
}

export function worksheetToText(rows: string[][]): string {
  const lines: string[] = [];
  for (const row of rows) {
    const cells = row.map((c) => (c ?? "").toString().trim()).filter(Boolean);
    if (cells.length === 0) continue;
    if (cells.length === 1) lines.push(cells[0]);
    else if (cells.length === 2) lines.push(`${cells[0]}: ${cells[1]}`);
    else lines.push(cells.join("  "));
  }
  return lines.join("\n");
}
