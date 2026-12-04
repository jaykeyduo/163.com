import type { ReactNode } from "react";
import { Field } from "./Field";
import type { Declaration, GoodsLine } from "../lib/types";

interface Props {
  decl: Declaration;
  onHead: (key: string, value: string) => void;
  onGoods: (index: number, patch: Partial<GoodsLine>) => void;
}

export function SwForm({ decl, onHead, onGoods }: Props) {
  const h = decl.head;
  return (
    <div className="sw-sheet">
      <header className="sw-top">
        <svg className="sw-logo" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="8" width="40" height="32" rx="3" fill="#fff" />
          <rect x="8" y="12" width="14" height="10" fill="#0b5ed7" />
          <rect x="26" y="12" width="14" height="10" fill="#f4c430" />
          <rect x="8" y="26" width="32" height="10" fill="#e74c3c" />
        </svg>
        <div className="sw-title">
          中国国际贸易单一窗口
          <small>CHINA INTERNATIONAL TRADE SINGLE WINDOW</small>
        </div>
        <div className="sw-user">货物申报 · 进口报关单草单</div>
      </header>
      <div className="sw-banner">草单预览 · 非正式申报 · 黄底必填 · 灰底系统返填 · 白底选填</div>
      <div className="sw-crumb">标准应用 / 货物申报 / 进口货物申报 / 进口报关单申报</div>
      <div className="sw-actions">
        <span title="草单预览，不写入海关">新增</span>
        <span title="草单预览，不写入海关">暂存</span>
        <span title="草单预览，不写入海关">复制</span>
        <button type="button" onClick={() => window.print()}>打印</button>
        <span title="草单预览，不写入海关">删除</span>
        <span title="草单预览，不写入海关">初始值模板</span>
        <span title="草单预览，不写入海关">随附单据</span>
        <span title="草单预览，不写入海关">资质查询</span>
        <span title="草单预览，不向海关申报">申报</span>
      </div>

      <section className="sw-panel">
        <h3>基本信息</h3>
        <div className="sw-grid">
          <Field field={h.customMaster} label="申报地海关" onChange={(v) => onHead("customMaster", v)} />
          <Field field={h.decStatus} label="申报状态" />
          <Field field={h.cusCiqNo} label="统一编号" />
          <Field field={h.preEntryId} label="预录入编号" />
          <Field field={h.entryId} label="海关编号" />
          <Field field={h.iEPort} label="进境关别" onChange={(v) => onHead("iEPort", v)} />
          <Field field={h.manualNo} label="备案号" onChange={(v) => onHead("manualNo", v)} />
          <Field field={h.contrNo} label="合同协议号" onChange={(v) => onHead("contrNo", v)} />
          <Field field={h.iEDate} label="进口日期" onChange={(v) => onHead("iEDate", v)} />
          <Field field={h.dDate} label="申报日期" />
        </div>

        <Party title="境内收货人">
          <Field field={h.rcvgdTradeScc} label="社会信用代码" onChange={(v) => onHead("rcvgdTradeScc", v)} />
          <Field field={h.rcvgdTradeCode} label="海关代码" onChange={(v) => onHead("rcvgdTradeCode", v)} />
          <Field field={h.rcvgdCiqCode} label="检验检疫编码" onChange={(v) => onHead("rcvgdCiqCode", v)} />
          <Field field={h.consigneeCname} label="企业名称" onChange={(v) => onHead("consigneeCname", v)} />
        </Party>
        <Party title="境外发货人" cols="1fr 2fr">
          <Field field={h.consignorCode} label="代码" onChange={(v) => onHead("consignorCode", v)} />
          <Field field={h.consignorEname} label="企业名称（外文）" onChange={(v) => onHead("consignorEname", v)} />
        </Party>
        <Party title="消费使用单位">
          <Field field={h.ownerScc} label="社会信用代码" onChange={(v) => onHead("ownerScc", v)} />
          <Field field={h.ownerCode} label="海关代码" onChange={(v) => onHead("ownerCode", v)} />
          <Field field={h.ownerCiqCode} label="检验检疫编码" onChange={(v) => onHead("ownerCiqCode", v)} />
          <Field field={h.ownerName} label="企业名称" onChange={(v) => onHead("ownerName", v)} />
        </Party>
        <Party title="申报单位">
          <Field field={h.agentScc} label="社会信用代码" onChange={(v) => onHead("agentScc", v)} />
          <Field field={h.agentCode} label="海关代码" onChange={(v) => onHead("agentCode", v)} />
          <Field field={h.agentCiqCode} label="检验检疫编码" onChange={(v) => onHead("agentCiqCode", v)} />
          <Field field={h.agentName} label="企业名称" onChange={(v) => onHead("agentName", v)} />
        </Party>

        <div className="sw-grid">
          <Field field={h.trafMode} label="运输方式" onChange={(v) => onHead("trafMode", v)} />
          <Field field={h.trafName} label="运输工具名称" onChange={(v) => onHead("trafName", v)} />
          <Field field={h.voyageNo} label="航次号" onChange={(v) => onHead("voyageNo", v)} />
          <Field field={h.billNo} label="提运单号" onChange={(v) => onHead("billNo", v)} />
          <Field field={h.supvMode} label="监管方式" onChange={(v) => onHead("supvMode", v)} />
          <Field field={h.cutMode} label="征免性质" onChange={(v) => onHead("cutMode", v)} />
          <Field field={h.licenseNo} label="许可证号" onChange={(v) => onHead("licenseNo", v)} />
          <Field field={h.tradeCountry} label="启运国(地区)" onChange={(v) => onHead("tradeCountry", v)} />
          <Field field={h.distinatePort} label="经停港" onChange={(v) => onHead("distinatePort", v)} />
          <Field field={h.transMode} label="成交方式" onChange={(v) => onHead("transMode", v)} />
          <label className="sw-cell">
            <span className="sw-lab">运费<i>选填</i></span>
            <span className="sw-triple">
              <input className="sw-f opt" value={h.feeMark.value} onChange={(e) => onHead("feeMark", e.target.value)} aria-label="运费标记" />
              <input className="sw-f opt" value={h.feeRate.value} onChange={(e) => onHead("feeRate", e.target.value)} aria-label="运费" />
              <input className="sw-f opt" value={h.feeCurr.value} onChange={(e) => onHead("feeCurr", e.target.value)} aria-label="运费币制" />
            </span>
          </label>
          <label className="sw-cell">
            <span className="sw-lab">保险费<i>选填</i></span>
            <span className="sw-triple">
              <input className="sw-f opt" value={h.insurMark.value} onChange={(e) => onHead("insurMark", e.target.value)} aria-label="保险费标记" />
              <input className="sw-f opt" value={h.insurRate.value} onChange={(e) => onHead("insurRate", e.target.value)} aria-label="保险费" />
              <input className="sw-f opt" value={h.insurCurr.value} onChange={(e) => onHead("insurCurr", e.target.value)} aria-label="保险费币制" />
            </span>
          </label>
          <label className="sw-cell">
            <span className="sw-lab">杂费<i>选填</i></span>
            <span className="sw-triple">
              <input className="sw-f opt" value={h.otherMark.value} onChange={(e) => onHead("otherMark", e.target.value)} aria-label="杂费标记" />
              <input className="sw-f opt" value={h.otherRate.value} onChange={(e) => onHead("otherRate", e.target.value)} aria-label="杂费" />
              <input className="sw-f opt" value={h.otherCurr.value} onChange={(e) => onHead("otherCurr", e.target.value)} aria-label="杂费币制" />
            </span>
          </label>
          <Field field={h.packNo} label="件数" onChange={(v) => onHead("packNo", v)} />
          <Field field={h.wrapType} label="包装种类" onChange={(v) => onHead("wrapType", v)} />
          <Field field={h.grossWt} label="毛重(KG)" onChange={(v) => onHead("grossWt", v)} />
          <Field field={h.netWt} label="净重(KG)" onChange={(v) => onHead("netWt", v)} />
          <Field field={h.tradeNation} label="贸易国别(地区)" onChange={(v) => onHead("tradeNation", v)} />
          <Field field={h.containerQty} label="集装箱数" />
          <Field field={h.attaDocu} label="随附单证" />
          <Field field={h.entryPort} label="入境口岸" onChange={(v) => onHead("entryPort", v)} />
          <Field field={h.goodsPlace} label="货物存放地点" onChange={(v) => onHead("goodsPlace", v)} />
          <Field field={h.despPort} label="启运港" onChange={(v) => onHead("despPort", v)} />
          <Field field={h.declType} label="报关单类型" onChange={(v) => onHead("declType", v)} />
          <Field field={h.noteS} label="备注" onChange={(v) => onHead("noteS", v)} wide />
          <Field field={h.markNo} label="标记唛码" onChange={(v) => onHead("markNo", v)} />
          <Field field={h.promiseItems} label="价格说明" onChange={(v) => onHead("promiseItems", v)} wide />
        </div>
        <p className="sw-hint">光标置于字段内可直接改。商品编号、单价、申报单位等 DO 通常没有，请在表体或导出 Excel 中补全。</p>
      </section>

      <section className="sw-panel">
        <h3>商品信息</h3>
        <div className="sw-table-wrap">
          <table className="sw-table">
            <thead>
              <tr>
                <th>项号</th>
                <th>备案序号</th>
                <th>商品编号</th>
                <th>商品名称</th>
                <th>规格型号</th>
                <th>成交数量</th>
                <th>成交单位</th>
                <th>单价</th>
                <th>总价</th>
                <th>币制</th>
                <th>法定第一数量</th>
                <th>法定第一单位</th>
                <th>原产国(地区)</th>
                <th>最终目的国</th>
                <th>境内目的地</th>
                <th>征免</th>
              </tr>
            </thead>
            <tbody>
              {decl.goods.map((g, i) => (
                <tr key={g.gNo + i}>
                  <td><input value={g.gNo} title={g.gNo} onChange={(e) => onGoods(i, { gNo: e.target.value })} aria-label="项号" /></td>
                  <td><input value={g.contrItem} title={g.contrItem} onChange={(e) => onGoods(i, { contrItem: e.target.value })} aria-label="备案序号" /></td>
                  <td className="col-code"><input className="req" value={g.codeTs} title={g.codeTs} onChange={(e) => onGoods(i, { codeTs: e.target.value })} aria-label="商品编号" /></td>
                  <td className="col-name"><input className="req" value={g.gName} title={g.gName} onChange={(e) => onGoods(i, { gName: e.target.value })} aria-label="商品名称" /></td>
                  <td className="col-name"><input value={g.gModel} title={g.gModel} onChange={(e) => onGoods(i, { gModel: e.target.value })} aria-label="规格型号" /></td>
                  <td><input className="req" value={g.gQty} title={g.gQty} onChange={(e) => onGoods(i, { gQty: e.target.value })} aria-label="成交数量" /></td>
                  <td><input value={g.gUnitName} title={g.gUnitName} onChange={(e) => onGoods(i, { gUnitName: e.target.value })} aria-label="成交单位" /></td>
                  <td><input className="req" value={g.declPrice} title={g.declPrice} onChange={(e) => onGoods(i, { declPrice: e.target.value })} aria-label="单价" /></td>
                  <td><input value={g.declTotal} title={g.declTotal} onChange={(e) => onGoods(i, { declTotal: e.target.value })} aria-label="总价" /></td>
                  <td><input value={g.tradeCurrName} title={g.tradeCurrName} onChange={(e) => onGoods(i, { tradeCurrName: e.target.value })} aria-label="币制" /></td>
                  <td><input value={g.qty1} title={g.qty1} onChange={(e) => onGoods(i, { qty1: e.target.value })} aria-label="法定第一数量" /></td>
                  <td><input value={g.unit1Name} title={g.unit1Name} onChange={(e) => onGoods(i, { unit1Name: e.target.value })} aria-label="法定第一单位" /></td>
                  <td><input className="req" value={g.originCountryName} title={g.originCountryName} onChange={(e) => onGoods(i, { originCountryName: e.target.value })} aria-label="原产国" /></td>
                  <td><input value={g.destCountryName} title={g.destCountryName} onChange={(e) => onGoods(i, { destCountryName: e.target.value })} aria-label="最终目的国" /></td>
                  <td><input value={g.districtCodeName} title={g.districtCodeName} onChange={(e) => onGoods(i, { districtCodeName: e.target.value })} aria-label="境内目的地" /></td>
                  <td><input value={g.dutyModeName} title={g.dutyModeName} onChange={(e) => onGoods(i, { dutyModeName: e.target.value })} aria-label="征免" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sw-panel">
        <h3>集装箱</h3>
        <table className="sw-table">
          <thead>
            <tr>
              <th>集装箱号</th>
              <th>规格</th>
              <th>拼箱标识</th>
              <th>商品项号关系</th>
              <th>箱货重量</th>
            </tr>
          </thead>
          <tbody>
            {decl.containers.length === 0 ? (
              <tr>
                <td colSpan={5}>无集装箱</td>
              </tr>
            ) : (
              decl.containers.map((c) => (
                <tr key={c.containerNo}>
                  <td>{c.containerNo}</td>
                  <td>
                    {c.containerMd} {c.containerMdName}
                  </td>
                  <td>{c.lclFlag === "1" ? "是" : "否"}</td>
                  <td>{c.goodsNo}</td>
                  <td>{c.weight}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Party({
  title,
  children,
  cols,
}: {
  title: string;
  children: ReactNode;
  cols?: string;
}) {
  return (
    <div className="sw-party">
      <div className="sw-party-title">{title}</div>
      <div className="sw-party-grid" style={cols ? { gridTemplateColumns: cols } : undefined}>
        {children}
      </div>
    </div>
  );
}
