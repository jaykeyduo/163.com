import { displayValue } from "../lib/escape";
import type { Declaration } from "../lib/types";

export function PaperForm({ decl }: { decl: Declaration }) {
  const h = (key: string) => displayValue(decl.head[key]?.value ?? "");
  const boxes = decl.containers.map((c) => `${c.containerNo}（${c.containerMdName}）`).join("；");

  return (
    <div className="paper-wrap">
      <article className="paper-sheet">
        <p className="paper-draft">草　单</p>
        <h1>中华人民共和国海关进口货物报关单</h1>
        <div className="paper-meta">
          <span>预录入编号：{h("preEntryId")}</span>
          <span>海关编号：{h("entryId")}</span>
          <span>页码/页数：1/1</span>
        </div>
        <table className="paper-head">
          <tbody>
            <tr>
              <td colSpan={2}>
                <em>境内收货人</em>
                {h("consigneeCname")}
                <br />
                {h("rcvgdTradeScc")}
              </td>
              <td>
                <em>进境关别</em>
                {h("iEPort")}
              </td>
              <td>
                <em>进口日期</em>
                {h("iEDate")}
              </td>
              <td>
                <em>申报日期</em>
                {h("dDate")}
              </td>
              <td>
                <em>备案号</em>
                {h("manualNo")}
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <em>境外发货人</em>
                {h("consignorEname")}
              </td>
              <td>
                <em>运输方式</em>
                {h("trafMode")}
              </td>
              <td>
                <em>运输工具名称及航次号</em>
                {h("trafName")} / {h("voyageNo")}
              </td>
              <td>
                <em>提运单号</em>
                {h("billNo")}
              </td>
              <td>
                <em>货物存放地点</em>
                {h("goodsPlace")}
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <em>消费使用单位</em>
                {h("ownerName")}
                <br />
                {h("ownerScc")}
              </td>
              <td>
                <em>监管方式</em>
                {h("supvMode")}
              </td>
              <td>
                <em>征免性质</em>
                {h("cutMode")}
              </td>
              <td>
                <em>许可证号</em>
                {h("licenseNo")}
              </td>
              <td>
                <em>启运港</em>
                {h("despPort")}
              </td>
            </tr>
            <tr>
              <td>
                <em>合同协议号</em>
                {h("contrNo")}
              </td>
              <td>
                <em>贸易国(地区)</em>
                {h("tradeNation")}
              </td>
              <td>
                <em>启运国(地区)</em>
                {h("tradeCountry")}
              </td>
              <td>
                <em>经停港</em>
                {h("distinatePort")}
              </td>
              <td colSpan={2}>
                <em>入境口岸</em>
                {h("entryPort")}
              </td>
            </tr>
            <tr>
              <td>
                <em>包装种类</em>
                {h("wrapType")}
              </td>
              <td>
                <em>件数</em>
                {h("packNo")}
              </td>
              <td>
                <em>毛重(千克)</em>
                {h("grossWt")}
              </td>
              <td>
                <em>净重(千克)</em>
                {h("netWt")}
              </td>
              <td colSpan={2}>
                <em>成交方式</em>
                {h("transMode")}
              </td>
            </tr>
            <tr>
              <td>
                <em>运费</em>
                {h("feeMark")} {h("feeRate")} {h("feeCurr")}
              </td>
              <td>
                <em>保费</em>
                {h("insurMark")} {h("insurRate")} {h("insurCurr")}
              </td>
              <td>
                <em>杂费</em>
                {h("otherMark")} {h("otherRate")} {h("otherCurr")}
              </td>
              <td colSpan={3}>
                <em>随附单证及编号</em>
                {h("attaDocu")}
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <em>标记唛码及备注</em>
                {h("markNo")}
                <br />
                {h("noteS")}
              </td>
              <td colSpan={2}>
                <em>集装箱号</em>
                {boxes}
              </td>
              <td colSpan={2}>
                <em>境内目的地</em>
                {decl.goods[0]?.districtCodeName}
              </td>
            </tr>
          </tbody>
        </table>
        <table className="paper-goods">
          <thead>
            <tr>
              <th>项号</th>
              <th>商品编号</th>
              <th>商品名称、规格型号</th>
              <th>数量及单位</th>
              <th>单价/总价/币制</th>
              <th>原产国(地区)</th>
              <th>最终目的国(地区)</th>
              <th>境内目的地</th>
              <th>征免</th>
            </tr>
          </thead>
          <tbody>
            {decl.goods.map((g) => (
              <tr key={g.gNo}>
                <td>
                  {g.gNo}
                  <br />
                  <span>{g.contrItem}</span>
                </td>
                <td>{g.codeTs}</td>
                <td className="left">
                  {g.gName}
                  <br />
                  <span>{g.gModel}</span>
                </td>
                <td>
                  {g.qty1} {g.unit1Name}
                  <br />
                  {g.qty2} {g.unit2Name}
                  <br />
                  {g.gQty} {g.gUnitName}
                </td>
                <td>
                  {g.declPrice}
                  <br />
                  {g.declTotal}
                  <br />
                  {g.tradeCurrName}
                </td>
                <td>{g.originCountryName}</td>
                <td>{g.destCountryName}</td>
                <td>{g.districtCodeName}</td>
                <td>{g.dutyModeName}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="paper-foot">
          <div>
            {h("promiseItems")}
            <br />
            自报自缴：{h("selfPay")}
          </div>
          <div>
            申报单位：{h("agentName")}
            <br />
            {h("agentScc")}
            <p>兹申明对以上内容承担如实申报、依法纳税之法律责任</p>
          </div>
          <div>
            报关人员：
            <br />
            电话：
            <br />
            填制日期：
          </div>
        </div>
      </article>
    </div>
  );
}
