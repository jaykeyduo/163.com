export interface CodeName {
  code: string;
  name: string;
}

export const CUSTOMS: CodeName[] = [
  { code: "2200", name: "上海海关" },
  { code: "2201", name: "浦东海关" },
  { code: "2202", name: "浦江海关" },
  { code: "2204", name: "吴淞海关" },
  { code: "2218", name: "外港海关" },
  { code: "2248", name: "洋山海关" },
  { code: "2225", name: "洋山海关" },
  { code: "2300", name: "南京海关" },
  { code: "2308", name: "新生圩海关" },
  { code: "3100", name: "青岛海关" },
  { code: "3700", name: "宁波海关" },
  { code: "5300", name: "深圳海关" },
  { code: "5301", name: "皇岗海关" },
  { code: "5304", name: "蛇口海关" },
  { code: "5200", name: "广州海关" },
  { code: "5100", name: "黄埔海关" },
  { code: "5101", name: "新港海关" },
  { code: "7900", name: "杭州海关" },
  { code: "7200", name: "天津海关" },
  { code: "0400", name: "北京海关" },
  { code: "4200", name: "厦门海关" },
];

export const TRAF_MODE: CodeName[] = [
  { code: "2", name: "水路运输" },
  { code: "4", name: "航空运输" },
  { code: "3", name: "铁路运输" },
  { code: "5", name: "邮件运输" },
  { code: "6", name: "边境特殊运输方式" },
  { code: "7", name: "公路运输" },
  { code: "9", name: "其他运输方式" },
];

export const TRADE_MODE: CodeName[] = [
  { code: "0110", name: "一般贸易" },
  { code: "0214", name: "来料加工" },
  { code: "0615", name: "进料对口" },
  { code: "3339", name: "其他进出口免费" },
  { code: "1300", name: "修理物品" },
  { code: "4561", name: "退运货物" },
];

export const CUT_MODE: CodeName[] = [
  { code: "101", name: "一般征税" },
  { code: "299", name: "其他法定" },
  { code: "601", name: "科研用品" },
];

export const TRANS_MODE: CodeName[] = [
  { code: "1", name: "CIF" },
  { code: "2", name: "C&F" },
  { code: "3", name: "FOB" },
  { code: "4", name: "C&I" },
  { code: "5", name: "市场价" },
  { code: "6", name: "垫仓" },
  { code: "7", name: "EXW" },
];

export const WRAP_TYPE: CodeName[] = [
  { code: "22", name: "纸制或纤维板制盒/箱" },
  { code: "23", name: "木箱" },
  { code: "29", name: "托盘" },
  { code: "32", name: "包/袋" },
  { code: "92", name: "散装" },
  { code: "99", name: "其他包装" },
  { code: "00", name: "散装" },
];

export const COUNTRY: CodeName[] = [
  { code: "CHN", name: "中国" },
  { code: "SGP", name: "新加坡" },
  { code: "JPN", name: "日本" },
  { code: "KOR", name: "韩国" },
  { code: "USA", name: "美国" },
  { code: "DEU", name: "德国" },
  { code: "VNM", name: "越南" },
  { code: "MYS", name: "马来西亚" },
  { code: "THA", name: "泰国" },
  { code: "TWN", name: "中国台湾" },
  { code: "HKG", name: "中国香港" },
  { code: "GBR", name: "英国" },
  { code: "AUS", name: "澳大利亚" },
  { code: "ITA", name: "意大利" },
  { code: "FRA", name: "法国" },
  { code: "NLD", name: "荷兰" },
  { code: "IDN", name: "印度尼西亚" },
  { code: "IND", name: "印度" },
];

export const PORT: Array<CodeName & { country?: string; aliases?: string[] }> = [
  { code: "SGSIN", name: "新加坡", country: "SGP", aliases: ["SINGAPORE", "SIN"] },
  { code: "JPYOK", name: "横滨", country: "JPN", aliases: ["YOKOHAMA"] },
  { code: "JPOSA", name: "大阪", country: "JPN", aliases: ["OSAKA"] },
  { code: "JPNGO", name: "名古屋", country: "JPN", aliases: ["NAGOYA"] },
  { code: "KRPUS", name: "釜山", country: "KOR", aliases: ["BUSAN", "PUSAN"] },
  { code: "USLAX", name: "洛杉矶", country: "USA", aliases: ["LOS ANGELES", "LA"] },
  { code: "USNYC", name: "纽约", country: "USA", aliases: ["NEW YORK"] },
  { code: "USSEA", name: "西雅图", country: "USA", aliases: ["SEATTLE"] },
  { code: "DEHAM", name: "汉堡", country: "DEU", aliases: ["HAMBURG"] },
  { code: "NLRTM", name: "鹿特丹", country: "NLD", aliases: ["ROTTERDAM"] },
  { code: "VNSGN", name: "胡志明市", country: "VNM", aliases: ["HO CHI MINH", "SAIGON"] },
  { code: "MYPKG", name: "巴生港", country: "MYS", aliases: ["PORT KLANG", "KLANG"] },
  { code: "THBKK", name: "曼谷", country: "THA", aliases: ["BANGKOK"] },
  { code: "CNSHA", name: "上海", country: "CHN", aliases: ["SHANGHAI"] },
  { code: "CNSHG", name: "上海", country: "CHN", aliases: ["SHANGHAI"] },
  { code: "CNYSN", name: "洋山", country: "CHN", aliases: ["YANGSHAN"] },
  { code: "CNNGB", name: "宁波", country: "CHN", aliases: ["NINGBO"] },
  { code: "CNSZX", name: "深圳", country: "CHN", aliases: ["SHENZHEN", "YANTIAN", "SHEKOU"] },
  { code: "CNNSA", name: "南沙", country: "CHN", aliases: ["NANSHA"] },
  { code: "CNTXG", name: "天津", country: "CHN", aliases: ["TIANJIN", "XINGANG"] },
  { code: "CNQIN", name: "青岛", country: "CHN", aliases: ["QINGDAO"] },
];

export const ENTRY_PORT: CodeName[] = [
  { code: "220100", name: "上海外高桥" },
  { code: "224800", name: "洋山" },
  { code: "310401", name: "青岛港" },
  { code: "370201", name: "宁波港" },
  { code: "530401", name: "蛇口" },
  { code: "520101", name: "广州港" },
  { code: "320102", name: "南京港" },
];

export const DISTRICT: CodeName[] = [
  { code: "31019", name: "浦东新区" },
  { code: "31011", name: "黄浦区" },
  { code: "31017", name: "静安区" },
  { code: "33021", name: "宁波市市辖区" },
  { code: "44031", name: "深圳市市辖区" },
  { code: "32011", name: "南京市市辖区" },
];

export const UNIT: CodeName[] = [
  { code: "035", name: "千克" },
  { code: "007", name: "个" },
  { code: "011", name: "件" },
  { code: "001", name: "台" },
  { code: "012", name: "双" },
  { code: "013", name: "打" },
  { code: "016", name: "把" },
  { code: "026", name: "箱" },
  { code: "030", name: "米" },
  { code: "032", name: "升" },
  { code: "036", name: "吨" },
];

export const CURRENCY: CodeName[] = [
  { code: "USD", name: "美元" },
  { code: "CNY", name: "人民币" },
  { code: "EUR", name: "欧元" },
  { code: "JPY", name: "日元" },
  { code: "GBP", name: "英镑" },
  { code: "HKD", name: "港币" },
  { code: "SGD", name: "新加坡元" },
];

export const DUTY_MODE: CodeName[] = [
  { code: "1", name: "照章征税" },
  { code: "2", name: "折半征税" },
  { code: "3", name: "全免" },
  { code: "4", name: "特案" },
  { code: "5", name: "征免" },
  { code: "6", name: "保证金" },
  { code: "7", name: "保函" },
];

export const CONTAINER_TYPE: CodeName[] = [
  { code: "11", name: "普通2标准箱" },
  { code: "12", name: "冷藏2标准箱" },
  { code: "13", name: "罐式2标准箱" },
  { code: "21", name: "普通4标准箱" },
  { code: "22", name: "冷藏4标准箱" },
  { code: "31", name: "超高4标准箱" },
];

export const DEC_TYPE: CodeName[] = [
  { code: "0", name: "有纸报关" },
  { code: "M", name: "通关无纸化" },
];

export function lookup(list: CodeName[], q: string): CodeName | undefined {
  const t = q.trim().toUpperCase();
  if (!t) return undefined;
  return (
    list.find((x) => x.code.toUpperCase() === t) ||
    list.find((x) => x.name.toUpperCase() === t) ||
    list.find((x) => x.name.includes(q.trim()) || q.trim().includes(x.name))
  );
}

export function lookupPort(q: string): (CodeName & { country?: string }) | undefined {
  const t = q.trim();
  if (!t) return undefined;
  const upper = t.toUpperCase();
  return (
    PORT.find((x) => x.code === upper || x.code.replace(/^CN|^SG|^JP|^KR|^US|^DE|^NL|^VN|^MY|^TH/, "") === upper) ||
    PORT.find((x) => x.name.toUpperCase() === upper) ||
    PORT.find((x) => (x.aliases ?? []).some((a) => upper.includes(a))) ||
    PORT.find((x) => upper.includes(x.name.toUpperCase()) || x.name.toUpperCase().includes(upper)) ||
    PORT.find((x) => upper.includes(x.code))
  );
}

export function guessCustomsFromPod(pod: string): CodeName {
  const u = pod.toUpperCase();
  if (u.includes("YANGSHAN") || u.includes("洋山")) return { code: "2248", name: "洋山海关" };
  if (u.includes("WAIGAOQIAO") || u.includes("外高桥") || u.includes("YANGSHAN") === false && (u.includes("SHANGHAI") || u.includes("上海"))) {
    if (u.includes("WAIGAOQIAO") || u.includes("外高桥")) return { code: "2218", name: "外港海关" };
    return { code: "2200", name: "上海海关" };
  }
  if (u.includes("NINGBO") || u.includes("宁波")) return { code: "3700", name: "宁波海关" };
  if (u.includes("SHEKOU") || u.includes("蛇口") || u.includes("YANTIAN") || u.includes("盐田") || u.includes("SHENZHEN") || u.includes("深圳"))
    return { code: "5300", name: "深圳海关" };
  if (u.includes("QINGDAO") || u.includes("青岛")) return { code: "3100", name: "青岛海关" };
  if (u.includes("TIANJIN") || u.includes("XINGANG") || u.includes("天津")) return { code: "7200", name: "天津海关" };
  if (u.includes("NANJING") || u.includes("南京") || u.includes("LONGITAN") || u.includes("龙潭")) return { code: "2300", name: "南京海关" };
  if (u.includes("GUANGZHOU") || u.includes("NANSHA") || u.includes("广州") || u.includes("南沙")) return { code: "5200", name: "广州海关" };
  return { code: "2200", name: "上海海关" };
}

export function guessEntryPort(pod: string): CodeName {
  const u = pod.toUpperCase();
  if (u.includes("YANGSHAN") || u.includes("洋山")) return { code: "224800", name: "洋山" };
  if (u.includes("NINGBO") || u.includes("宁波")) return { code: "370201", name: "宁波港" };
  if (u.includes("SHEKOU") || u.includes("蛇口")) return { code: "530401", name: "蛇口" };
  if (u.includes("NANJING") || u.includes("南京") || u.includes("龙潭")) return { code: "320102", name: "南京港" };
  return { code: "220100", name: "上海外高桥" };
}

export function guessWrap(packages: string, packageType: string): CodeName {
  const t = `${packages} ${packageType}`.toUpperCase();
  if (/PALLET|托盘/.test(t)) return { code: "29", name: "托盘" };
  if (/WOOD|木箱|CASE/.test(t)) return { code: "23", name: "木箱" };
  if (/BAG|包|袋/.test(t)) return { code: "32", name: "包/袋" };
  if (/CARTON|CTN|纸箱|BOX/.test(t)) return { code: "22", name: "纸制或纤维板制盒/箱" };
  if (/BULK|散装/.test(t)) return { code: "92", name: "散装" };
  return { code: "22", name: "纸制或纤维板制盒/箱" };
}

export function guessTransMode(term: string): CodeName {
  const t = term.toUpperCase().replace(/\s+/g, "");
  if (t.includes("FOB") || t.includes("FREEONBOARD")) return { code: "3", name: "FOB" };
  if (t.includes("CFR") || t.includes("C&F") || t.includes("CNF") || t.includes("CANDF")) return { code: "2", name: "C&F" };
  if (t.includes("EXW")) return { code: "7", name: "EXW" };
  if (t.includes("CIF") || t.includes("COSTINSURANCE")) return { code: "1", name: "CIF" };
  return { code: "1", name: "CIF" };
}

export function guessContainerType(size: string, type: string): CodeName {
  const t = `${size} ${type}`.toUpperCase();
  if (/40|45|HC|HQ|HIGH/.test(t)) return { code: "31", name: "超高4标准箱" };
  if (/40/.test(t) && /RF|REEFER/.test(t)) return { code: "22", name: "冷藏4标准箱" };
  if (/40/.test(t)) return { code: "21", name: "普通4标准箱" };
  if (/20/.test(t) && /RF|REEFER/.test(t)) return { code: "12", name: "冷藏2标准箱" };
  if (/20/.test(t)) return { code: "11", name: "普通2标准箱" };
  return { code: "31", name: "超高4标准箱" };
}
