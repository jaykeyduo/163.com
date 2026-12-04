import { escapeHtml, displayValue } from "./escape";
import type { Declaration, GoodsLine, HeadField } from "./types";

function v(decl: Declaration, key: string): string {
  return displayValue(decl.head[key]?.value ?? "");
}

function kindClass(field?: HeadField): string {
  if (!field) return "opt";
  if (field.kind === "required") return "req";
  if (field.kind === "system") return "sys";
  return "opt";
}

function inp(decl: Declaration, key: string, extraClass = ""): string {
  const field = decl.head[key];
  return `<input class="f ${kindClass(field)}${extraClass ? ` ${extraClass}` : ""}" value="${escapeHtml(v(decl, key))}" readonly />`;
}

function labeled(decl: Declaration, key: string, label?: string): string {
  const field = decl.head[key];
  const name = label ?? field?.name ?? key;
  return `<label class="cell"><span class="lab">${escapeHtml(name)}</span>${inp(decl, key)}</label>`;
}

function party(decl: Declaration, title: string, scc: string, hscode: string, ciq: string, name: string): string {
  return `<div class="party">
    <div class="party-title">${escapeHtml(title)}</div>
    <div class="party-grid">
      ${labeled(decl, scc, "社会信用代码")}
      ${labeled(decl, hscode, "海关代码")}
      ${labeled(decl, ciq, "检验检疫编码")}
      ${labeled(decl, name, "企业名称")}
    </div>
  </div>`;
}

function goodsRow(g: GoodsLine): string {
  const cells = [
    g.gNo, g.contrItem, g.codeTs, g.gName, g.gModel, g.gQty, g.gUnitName,
    g.declPrice, g.declTotal, g.tradeCurrName, g.qty1, g.unit1Name, g.qty2, g.unit2Name,
    g.originCountryName, g.destCountryName, g.districtCodeName, g.dutyModeName,
  ];
  return `<tr>${cells.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`;
}

const CSS = `
:root { --sw-blue:#1677ff; --sw-header:#0b5ed7; --sw-req:#fff6b0; --sw-sys:#ececec; --sw-line:#c5c5c5; --sw-lab:#333; }
*{box-sizing:border-box}
body{margin:0;background:#eef3f8;color:#222;font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC",sans-serif;}
.sw-app{min-height:100vh}
.sw-top{background:linear-gradient(90deg,#0b5ed7,#1a73e8);color:#fff;display:flex;align-items:center;gap:14px;padding:8px 16px;}
.sw-logo{width:36px;height:36px}
.sw-title{font-size:18px;font-weight:700;letter-spacing:.04em}
.sw-title small{display:block;font-size:10px;opacity:.85;font-weight:500;letter-spacing:.12em}
.sw-crumb{background:#f7f9fc;border-bottom:1px solid #dbe4ef;padding:6px 16px;font-size:12px;color:#4b5b6b}
.sw-bar{background:#fff;border-bottom:1px solid #d9e2ec;padding:8px 12px;display:flex;gap:8px;flex-wrap:wrap}
.sw-bar button{background:#1677ff;color:#fff;border:0;border-radius:2px;padding:5px 14px;font:inherit;font-size:13px}
.sw-bar button.ghost{background:#fff;color:#1677ff;border:1px solid #1677ff}
.sw-body{padding:10px 12px 40px}
.panel{background:#fff;border:1px solid #d0d7de;margin-bottom:10px}
.panel h3{margin:0;padding:6px 10px;background:#f3f6fa;border-bottom:1px solid #e5ebf1;font-size:13px;color:#1d4f91}
.form-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px 8px;padding:10px}
.cell{display:flex;flex-direction:column;gap:2px;min-width:0}
.lab{font-size:12px;color:#333;line-height:1.2}
.f{height:26px;border:1px solid #bfbfbf;padding:0 6px;font:inherit;font-size:12px;width:100%}
.f.req{background:#fff6b0}
.f.sys{background:#ececec;color:#555}
.f.opt{background:#fff}
.party{padding:8px 10px 4px;border-top:1px dashed #e5ebf1}
.party-title{font-size:12px;color:#1d4f91;font-weight:700;margin-bottom:4px}
.party-grid{display:grid;grid-template-columns:1.2fr .9fr .9fr 1.6fr;gap:6px 8px}
.triple{display:grid;grid-template-columns:70px 1fr 90px;gap:4px}
.hint{padding:6px 10px 10px;font-size:12px;color:#c0392b}
table.goods{width:100%;border-collapse:collapse;font-size:12px}
table.goods th,table.goods td{border:1px solid #c5c5c5;padding:4px 6px;text-align:center}
table.goods th{background:#e8f1ff;font-weight:600}
.box-table{width:100%;border-collapse:collapse;font-size:12px}
.box-table th,.box-table td{border:1px solid #c5c5c5;padding:4px 6px}
.box-table th{background:#e8f1ff}
.draft-banner{background:#fff7e6;color:#8a5a00;padding:6px 12px;font-size:12px;border-bottom:1px solid #f0d9a6}
@media print {
  .sw-bar,.draft-banner,.no-print{display:none !important}
  body{background:#fff}
  .panel{break-inside:avoid}
}
`;

export function swDraftHtml(decl: Declaration): string {
  const goods = decl.goods.map(goodsRow).join("");
  const boxes = decl.containers
    .map(
      (c) =>
        `<tr><td>${escapeHtml(c.containerNo)}</td><td>${escapeHtml(c.containerMd)} ${escapeHtml(c.containerMdName)}</td><td>${escapeHtml(c.lclFlag === "1" ? "是" : "否")}</td><td>${escapeHtml(c.goodsNo)}</td><td>${escapeHtml(c.weight)}</td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>进口报关单草单 - ${escapeHtml(v(decl, "billNo") || decl.sourceFile)}</title>
<style>${CSS}</style>
</head>
<body>
<div class="sw-app">
  <header class="sw-top">
    <svg class="sw-logo" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="4" y="8" width="40" height="32" rx="3" fill="#fff"/>
      <rect x="8" y="12" width="14" height="10" fill="#0b5ed7"/>
      <rect x="26" y="12" width="14" height="10" fill="#f4c430"/>
      <rect x="8" y="26" width="32" height="10" fill="#e74c3c"/>
    </svg>
    <div class="sw-title">中国国际贸易单一窗口<small>CHINA INTERNATIONAL TRADE SINGLE WINDOW</small></div>
  </header>
  <div class="draft-banner">报关单草单 · 非正式申报 · 由提货单/Excel生成 · 请核对后登录单一窗口正式录入</div>
  <div class="sw-crumb">标准应用 / 货物申报 / 进口货物申报 / 进口报关单申报</div>
  <div class="sw-bar no-print">
    <button>新增</button><button>暂存</button><button>复制</button>
    <button onclick="window.print()">打印</button>
    <button>删除</button><button>初始值模板</button><button>随附单据</button>
    <button>申报</button>
  </div>
  <div class="sw-body">
    <section class="panel">
      <h3>基本信息</h3>
      <div class="form-grid">
        ${labeled(decl, "customMaster", "申报地海关")}
        ${labeled(decl, "decStatus", "申报状态")}
        ${labeled(decl, "cusCiqNo", "统一编号")}
        ${labeled(decl, "preEntryId", "预录入编号")}
        ${labeled(decl, "entryId", "海关编号")}
        ${labeled(decl, "iEPort", "进境关别")}
        ${labeled(decl, "manualNo", "备案号")}
        ${labeled(decl, "contrNo", "合同协议号")}
        ${labeled(decl, "iEDate", "进口日期")}
        ${labeled(decl, "dDate", "申报日期")}
      </div>
      ${party(decl, "境内收货人", "rcvgdTradeScc", "rcvgdTradeCode", "rcvgdCiqCode", "consigneeCname")}
      <div class="party">
        <div class="party-title">境外发货人</div>
        <div class="party-grid" style="grid-template-columns:1fr 2fr">
          ${labeled(decl, "consignorCode", "代码")}
          ${labeled(decl, "consignorEname", "企业名称（外文）")}
        </div>
      </div>
      ${party(decl, "消费使用单位", "ownerScc", "ownerCode", "ownerCiqCode", "ownerName")}
      ${party(decl, "申报单位", "agentScc", "agentCode", "agentCiqCode", "agentName")}
      <div class="form-grid">
        ${labeled(decl, "trafMode", "运输方式")}
        ${labeled(decl, "trafName", "运输工具名称")}
        ${labeled(decl, "voyageNo", "航次号")}
        ${labeled(decl, "billNo", "提运单号")}
        ${labeled(decl, "supvMode", "监管方式")}
        ${labeled(decl, "cutMode", "征免性质")}
        ${labeled(decl, "licenseNo", "许可证号")}
        ${labeled(decl, "tradeCountry", "启运国(地区)")}
        ${labeled(decl, "distinatePort", "经停港")}
        ${labeled(decl, "transMode", "成交方式")}
        <label class="cell"><span class="lab">运费</span><span class="triple">${inp(decl, "feeMark")}${inp(decl, "feeRate")}${inp(decl, "feeCurr")}</span></label>
        <label class="cell"><span class="lab">保险费</span><span class="triple">${inp(decl, "insurMark")}${inp(decl, "insurRate")}${inp(decl, "insurCurr")}</span></label>
        <label class="cell"><span class="lab">杂费</span><span class="triple">${inp(decl, "otherMark")}${inp(decl, "otherRate")}${inp(decl, "otherCurr")}</span></label>
        ${labeled(decl, "packNo", "件数")}
        ${labeled(decl, "wrapType", "包装种类")}
        ${labeled(decl, "grossWt", "毛重(KG)")}
        ${labeled(decl, "netWt", "净重(KG)")}
        ${labeled(decl, "tradeNation", "贸易国别(地区)")}
        ${labeled(decl, "containerQty", "集装箱数")}
        ${labeled(decl, "attaDocu", "随附单证")}
        ${labeled(decl, "entryPort", "入境口岸")}
        ${labeled(decl, "goodsPlace", "货物存放地点")}
        ${labeled(decl, "despPort", "启运港")}
        ${labeled(decl, "declType", "报关单类型")}
        ${labeled(decl, "noteS", "备注")}
        ${labeled(decl, "markNo", "标记唛码")}
        ${labeled(decl, "promiseItems", "价格说明")}
      </div>
      <div class="hint">黄底为必填，灰底为系统返填，白底为选填。光标所在字段的填制要求见《进出口货物报关单填制规范》。</div>
    </section>
    <section class="panel">
      <h3>商品信息</h3>
      <table class="goods">
        <thead>
          <tr>
            <th>项号</th><th>备案序号</th><th>商品编号</th><th>商品名称</th><th>规格型号</th>
            <th>成交数量</th><th>成交单位</th><th>单价</th><th>总价</th><th>币制</th>
            <th>法定第一数量</th><th>法定第一单位</th><th>法定第二数量</th><th>法定第二单位</th>
            <th>原产国(地区)</th><th>最终目的国(地区)</th><th>境内目的地</th><th>征免</th>
          </tr>
        </thead>
        <tbody>${goods || `<tr>${"<td></td>".repeat(18)}</tr>`}</tbody>
      </table>
    </section>
    <section class="panel">
      <h3>集装箱</h3>
      <table class="box-table">
        <thead><tr><th>集装箱号</th><th>规格</th><th>拼箱标识</th><th>商品项号关系</th><th>箱货重量</th></tr></thead>
        <tbody>${boxes || "<tr><td colspan='5'>无集装箱</td></tr>"}</tbody>
      </table>
    </section>
  </div>
</div>
</body>
</html>`;
}

export function jg01Html(decl: Declaration): string {
  const h = (key: string) => escapeHtml(v(decl, key));
  const goods = decl.goods
    .map((g) => {
      const qty = [g.qty1 && `${g.qty1} ${g.unit1Name}`, g.qty2 && `${g.qty2} ${g.unit2Name}`, g.gQty && `${g.gQty} ${g.gUnitName}`]
        .filter(Boolean)
        .map(escapeHtml)
        .join("<br/>");
      return `<tr>
        <td>${escapeHtml(g.gNo)}<br/><span class="sub">${escapeHtml(g.contrItem)}</span></td>
        <td>${escapeHtml(g.codeTs)}</td>
        <td class="left">${escapeHtml(g.gName)}<br/><span class="sub">${escapeHtml(g.gModel)}</span></td>
        <td>${qty}</td>
        <td>${escapeHtml(g.declPrice)}<br/>${escapeHtml(g.declTotal)}<br/>${escapeHtml(g.tradeCurrName)}</td>
        <td>${escapeHtml(g.originCountryName)}</td>
        <td>${escapeHtml(g.destCountryName)}</td>
        <td>${escapeHtml(g.districtCodeName)}</td>
        <td>${escapeHtml(g.dutyModeName)}</td>
      </tr>`;
    })
    .join("");

  const boxes = decl.containers.map((c) => `${c.containerNo}(${c.containerMdName})`).join("；");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8"/>
<title>中华人民共和国海关进口货物报关单</title>
<style>
@page{size:A4 landscape;margin:10mm}
body{margin:0;background:#d7d2c8;font-family:SimSun,"Songti SC","Noto Serif SC",serif;color:#111}
.sheet{width:297mm;min-height:200mm;margin:12px auto;background:#fff;padding:10mm 9mm;box-shadow:0 8px 24px rgba(0,0,0,.18)}
h1{text-align:center;font-size:22px;letter-spacing:.3em;margin:0 0 6px;font-weight:700}
.meta{display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px}
table.form{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}
table.form td,table.form th{border:1px solid #222;padding:3px 5px;vertical-align:top}
.k{color:#333;font-size:11px}
.draft{text-align:center;color:#a33;font-size:12px;margin-bottom:6px;letter-spacing:.4em}
.sub{color:#444;font-size:11px}
.left{text-align:left}
.foot{font-size:12px;margin-top:6px;display:grid;grid-template-columns:1.2fr 1.4fr 1fr;gap:8px}
.sign{height:48px}
@media print{body{background:#fff}.sheet{margin:0;box-shadow:none;width:auto}}
</style>
</head>
<body>
<div class="sheet">
  <div class="draft">草　单</div>
  <h1>中华人民共和国海关进口货物报关单</h1>
  <div class="meta">
    <span>预录入编号：${h("preEntryId")}</span>
    <span>海关编号：${h("entryId")}</span>
    <span>页码/页数：1/1</span>
  </div>
  <table class="form">
    <tr>
      <td colspan="2"><div class="k">境内收货人</div>${h("consigneeCname")}<br/>${h("rcvgdTradeScc")}</td>
      <td><div class="k">进境关别</div>${h("iEPort")}</td>
      <td><div class="k">进口日期</div>${h("iEDate")}</td>
      <td><div class="k">申报日期</div>${h("dDate")}</td>
      <td><div class="k">备案号</div>${h("manualNo")}</td>
    </tr>
    <tr>
      <td colspan="2"><div class="k">境外发货人</div>${h("consignorEname")}</td>
      <td><div class="k">运输方式</div>${h("trafMode")}</td>
      <td><div class="k">运输工具名称及航次号</div>${h("trafName")} / ${h("voyageNo")}</td>
      <td><div class="k">提运单号</div>${h("billNo")}</td>
      <td><div class="k">货物存放地点</div>${h("goodsPlace")}</td>
    </tr>
    <tr>
      <td colspan="2"><div class="k">消费使用单位</div>${h("ownerName")}<br/>${h("ownerScc")}</td>
      <td><div class="k">监管方式</div>${h("supvMode")}</td>
      <td><div class="k">征免性质</div>${h("cutMode")}</td>
      <td><div class="k">许可证号</div>${h("licenseNo")}</td>
      <td><div class="k">启运港</div>${h("despPort")}</td>
    </tr>
    <tr>
      <td><div class="k">合同协议号</div>${h("contrNo")}</td>
      <td><div class="k">贸易国(地区)</div>${h("tradeNation")}</td>
      <td><div class="k">启运国(地区)</div>${h("tradeCountry")}</td>
      <td><div class="k">经停港</div>${h("distinatePort")}</td>
      <td colspan="2"><div class="k">入境口岸</div>${h("entryPort")}</td>
    </tr>
    <tr>
      <td><div class="k">包装种类</div>${h("wrapType")}</td>
      <td><div class="k">件数</div>${h("packNo")}</td>
      <td><div class="k">毛重(千克)</div>${h("grossWt")}</td>
      <td><div class="k">净重(千克)</div>${h("netWt")}</td>
      <td colspan="2"><div class="k">成交方式</div>${h("transMode")}</td>
    </tr>
    <tr>
      <td><div class="k">运费</div>${h("feeMark")} ${h("feeRate")} ${h("feeCurr")}</td>
      <td><div class="k">保费</div>${h("insurMark")} ${h("insurRate")} ${h("insurCurr")}</td>
      <td><div class="k">杂费</div>${h("otherMark")} ${h("otherRate")} ${h("otherCurr")}</td>
      <td colspan="3"><div class="k">随附单证及编号</div>${h("attaDocu")}</td>
    </tr>
    <tr>
      <td colspan="2"><div class="k">标记唛码及备注</div>${h("markNo")}<br/>${h("noteS")}</td>
      <td colspan="2"><div class="k">集装箱号</div>${escapeHtml(boxes)}</td>
      <td colspan="2"><div class="k">境内目的地</div>${escapeHtml(decl.goods[0]?.districtCodeName ?? "")}</td>
    </tr>
    <tr>
      <th style="width:7%">项号</th>
      <th style="width:11%">商品编号</th>
      <th>商品名称及规格型号</th>
      <th style="width:12%">数量及单位</th>
      <th style="width:11%">单价/总价/币制</th>
      <th style="width:9%">原产国(地区)</th>
      <th style="width:9%">最终目的国(地区)</th>
      <th style="width:9%">境内目的地</th>
      <th style="width:7%">征免</th>
    </tr>
    ${goods}
  </table>
  <div class="foot">
    <div>特殊关系确认、价格影响确认、支付特许权使用费确认：${h("promiseItems")}<br/>自报自缴：${h("selfPay")}</div>
    <div>申报单位：${h("agentName")}<br/>${h("agentScc")}<div class="sign">兹申明对以上内容承担如实申报、依法纳税之法律责任</div></div>
    <div>报关人员：<br/>电话：<br/>填制日期：</div>
  </div>
</div>
</body>
</html>`;
}

export function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadBuffer(filename: string, data: ArrayBuffer, mime: string) {
  const blob = new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
