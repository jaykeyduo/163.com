# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript, all processing in the browser. Chosen so Delivery Order files never leave the workstation, Excel round-trip works offline, and the app can be published as a static site.

## Users

报关行制单员、货代单证、进口收货人关务。他们拿到船公司/货代签发的 Delivery Order（提货单），要先整理成可改的 Excel，再生成能对照中国国际贸易单一窗口「进口报关单申报」录入界面核对的报关单草单。

## Product Purpose

读取 DO（PDF / Excel / 文本），抽取运输与货物字段，生成可回读的 Excel，并把同一份数据渲染成与单一窗口报关单草单同结构的 HTML（录入界面 + JG01 打印版）。成功标准：制单员能用样例或自己的 DO 走出「上传 → Excel → 草单」完整一票，缺项一眼可见。

## Positioning

中间格式是一张与单一窗口字段同名的 Excel（表头 / 表体 / 集装箱），草单 HTML 按单一窗口黄底必填、灰底返填、白底选填的录入界面排版，而不是另做一套业务表单。

## Operating Context

- 输入：海运进口 Delivery Order（提货单），偶发提单摘录、舱单文本、已填的关务 Excel。
- 输出：xlsx、可打印/可另存的 HTML 草单。
- 现场：办公室显示器，需要对照单一窗口边改边看。
- 本工具不向海关申报，不替代单一窗口。

## Capabilities and Constraints

- 浏览器内解析 DO 文本、表格、可选 PDF 文字层；扫描件无文字层时需人工粘贴或先填 Excel。
- 从 DO 能稳定抽出的是运输与包装字段（提单号、船名航次、箱号、港口、收发货人、件毛体）；HS 编码、监管方式、征免等关务项需人工补全。
- Excel 可再导入，改完再出草单。
- 不连接单一窗口、不读写口岸卡、不保存用户单证到服务器。
- 推断（本云端会话用户未应答访谈，按任务原文落地）：默认进口海运一般贸易草单；进出口切换作为后续项。

## Brand Commitments

草单视觉跟单一窗口标准版货物申报录入界面和海关总署 2018 年第 61 号公告后的横版进口货物报关单（JG01），不另起品牌皮肤覆盖这两张单。

## Evidence on Hand

无真实客户 DO。演示数据为合成样例，界面标明「样例」。

## Product Principles

1. 单证不出浏览器。
2. Excel 是唯一可编辑的中间账本，HTML 是它的版式投影。
3. 草单看起来必须像单一窗口，而不是「关务风格」的重新设计。
4. 缺项用黄底必填色说话，不靠口号。
5. 样例必须是完整可跑的一票，而不是空壳。
