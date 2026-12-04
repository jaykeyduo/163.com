import { describe, expect, it } from "vitest";
import { declarationToWorkbook, isDeclarationWorkbook, workbookToDeclaration } from "./excel";
import { jg01Html, swDraftHtml } from "./htmlDraft";
import { mapDoToDeclaration } from "./mapToDeclaration";
import { parseDeliveryOrderText } from "./parseDo";
import { SAMPLE_DO_TEXT } from "./sampleDo";

describe("parseDeliveryOrderText", () => {
  it("reads the sample COSCO DO", () => {
    const d = parseDeliveryOrderText(SAMPLE_DO_TEXT, "sample.txt");
    expect(d.blNo).toBe("COSU6358123450");
    expect(d.hblNo).toBe("SINE2601188");
    expect(d.vessel).toContain("COSCO SHIPPING LEO");
    expect(d.voyage).toBe("048E");
    expect(d.pol.toUpperCase()).toContain("SINGAPORE");
    expect(d.pod.toUpperCase()).toContain("SHANGHAI");
    expect(d.consignee).toContain("上海澄湾");
    expect(d.consigneeScc).toBe("91310115MA1FL88X2K");
    expect(d.shipper).toContain("PACIFIC COMPONENT");
    expect(d.grossWeight).toBe("25820.00");
    expect(d.netWeight).toBe("22900.00");
    expect(d.packages).toMatch(/1720/);
    expect(d.freightTerm.toUpperCase()).toContain("CIF");
    expect(d.containers.map((c) => c.no)).toEqual(["CSNU2837465", "TCLU9182736"]);
    expect(d.containers[0]?.weight).toBe("12880.00");
    expect(d.containers[1]?.weight).toBe("12940.00");
    expect(d.extra.contractNo).toMatch(/CW-2026-1188/);
    expect(d.extra.hsCode).toBe("8536900000");
  });

  it("reads Chinese labels", () => {
    const d = parseDeliveryOrderText(`提单号：EGLV123456789012
船名：EVER GIVEN
航次：011W
装货港：YOKOHAMA
卸货港：NINGBO
收货人：宁波示例贸易有限公司
件数：20 木箱
毛重：1200 KGS
净重：1000 KGS
箱号：MSCU1112223
唛头：ABC
货名：轴承`);
    expect(d.blNo).toBe("EGLV123456789012");
    expect(d.vessel).toBe("EVER GIVEN");
    expect(d.voyage).toBe("011W");
    expect(d.containers[0]?.no).toBe("MSCU1112223");
  });
});

describe("mapDoToDeclaration", () => {
  it("maps sample DO onto Single Window fields", () => {
    const { declaration, warnings } = mapDoToDeclaration(parseDeliveryOrderText(SAMPLE_DO_TEXT));
    expect(declaration.head.billNo.value).toBe("COSU6358123450");
    expect(declaration.head.trafName.value).toContain("COSCO");
    expect(declaration.head.voyageNo.value).toBe("048E");
    expect(declaration.head.iEPortName.value).toBe("洋山海关");
    expect(declaration.head.tradeCountryName.value).toBe("新加坡");
    expect(declaration.head.transModeName.value).toBe("CIF");
    expect(declaration.head.packNo.value).toBe("1720");
    expect(declaration.head.grossWt.value).toBe("25820.00");
    expect(declaration.head.consigneeCname.value).toContain("澄湾");
    expect(declaration.containers).toHaveLength(2);
    expect(declaration.containers[0]?.weight).toBe("12880.00");
    expect(declaration.goods[0]?.gName).toMatch(/连接器|CONNECTOR/i);
    expect(declaration.goods[0]?.codeTs).toBe("8536900000");
    expect(declaration.goods[0]?.gQty).toBe("1720");
    expect(declaration.head.agentName.value).toContain("澄湾");
    expect(warnings.some((w) => w.code === "bl")).toBe(false);
  });
});

describe("excel round trip", () => {
  it("writes 表头/表体/集装箱 and reads them back", () => {
    const mapped = mapDoToDeclaration(parseDeliveryOrderText(SAMPLE_DO_TEXT));
    mapped.declaration.goods[0].codeTs = "8536900000";
    mapped.declaration.goods[0].declPrice = "1.25";
    const wb = declarationToWorkbook(mapped.declaration);
    expect(isDeclarationWorkbook(wb)).toBe(true);
    expect(wb.SheetNames).toEqual(["表头", "表体", "集装箱", "原始摘录", "说明"]);
    const back = workbookToDeclaration(wb, mapped.declaration);
    expect(back.head.billNo.value).toBe("COSU6358123450");
    expect(back.goods[0]?.codeTs).toBe("8536900000");
    expect(back.goods[0]?.declPrice).toBe("1.25");
    expect(back.containers[0]?.containerNo).toBe("CSNU2837465");
  });
});

describe("html draft", () => {
  it("renders Single Window draft with escaped values and yellow fields", () => {
    const mapped = mapDoToDeclaration(parseDeliveryOrderText(SAMPLE_DO_TEXT));
    mapped.declaration.head.noteS.value = `<script>alert(1)</script>`;
    const html = swDraftHtml(mapped.declaration);
    expect(html).toContain("中国国际贸易单一窗口");
    expect(html).toContain("进口报关单申报");
    expect(html).toContain("COSU6358123450");
    expect(html).toContain("CSNU2837465");
    expect(html).toContain("class=\"f req\"");
    expect(html).toContain("class=\"f sys\"");
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
  });

  it("renders JG01 paper draft", () => {
    const mapped = mapDoToDeclaration(parseDeliveryOrderText(SAMPLE_DO_TEXT));
    const html = jg01Html(mapped.declaration);
    expect(html).toContain("中华人民共和国海关进口货物报关单");
    expect(html).toContain("境内收货人");
    expect(html).toContain("运输工具名称及航次号");
    expect(html).toContain("COSU6358123450");
  });
});
