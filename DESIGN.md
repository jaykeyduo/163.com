---
name: 提货单转报关单草单
description: 海关夜班台托住单一窗口草单，黄底必填、灰底返填。
colors:
  rail: "#0c2744"
  rail-deep: "#13375c"
  gold: "#d9a441"
  sw-blue: "#1677ff"
  sw-header: "#0b5ed7"
  sw-req: "#fff6b0"
  sw-sys: "#ececec"
  ink: "#1a2433"
  muted: "#4d5d73"
  paper: "#f4f1ea"
  stage: "#cfd8e3"
  danger: "#a32020"
typography:
  display:
    fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.02em"
  title:
    fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.04em"
  body:
    fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  paper:
    fontFamily: "SimSun, Songti SC, Noto Serif SC, serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "normal"
rounded:
  none: "0"
  sm: "2px"
spacing:
  field: "6px"
  panel: "10px"
  rail: "18px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "#1a1408"
    rounded: "{rounded.none}"
    padding: "9px 12px"
  button-sw:
    backgroundColor: "{colors.sw-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  field-required:
    backgroundColor: "{colors.sw-req}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "26px"
  field-system:
    backgroundColor: "{colors.sw-sys}"
    textColor: "#555555"
    rounded: "{rounded.none}"
    height: "26px"
---

# Design System: 提货单转报关单草单

## Overview

**Creative North Star: "海关夜班台"**

侧栏是关务值班台：海军蓝、金压边、白字。工作面不是另一张产品仪表盘，而是把中国国际贸易单一窗口进口报关单录入界面原样铺开，黄底必填、灰底返填、白底选填。打印页换成宋体横版 JG01。

系统只服务制单：密度高、字段多、少装饰。工具铬和官方草单要一眼分得开，但草单自己必须像单一窗口。

**Key Characteristics:**
- 左栏海军蓝值班台，右栏单一窗口/JG01 草单
- 必填色是 `#fff6b0`，返填色是 `#ececec`
- 草单用微软雅黑，打印版用宋体

## Colors

夜班蓝托住工作台，单一窗口蓝只出现在草单头和草单按钮。

### Primary
- **夜班蓝** (#0c2744)：左侧来源栏整列。
- **单一窗口蓝** (#1677ff / #0b5ed7)：草单顶栏与仿官方操作条。

### Secondary
- **压边金** (#d9a441)：侧栏右边线、主上传按钮。

### Neutral
- **墨** (#1a2433)：正文。
- **台面灰** (#cfd8e3)：草单周围作业台。
- **必填黄** (#fff6b0) / **返填灰** (#ececec)：字段底色，有语义，不当点缀。

### Named Rules
**The Draft Color Rule.** 黄/灰/白只用于报关单字段填制状态，不拿去给营销块上色。

## Typography

**Display Font:** Microsoft YaHei (PingFang SC, Noto Sans SC)
**Body Font:** 同上
**Paper Font:** SimSun / Songti SC

单一窗口本身用雅黑；海关纸质单用宋体。这是复刻，不是品牌展示字体。

### Hierarchy
- **Display** (700, 32px)：空态工作说明。
- **Title** (700, 18px)：侧栏产品名、单一窗口中文标题。
- **Body** (400, 13px)：步骤、状态。
- **Label** (400, 12px)：草单字段名。
- **Paper** (宋体 12px / 标题 22px 字距 0.28em)：JG01。

## Layout

桌面：300px 侧栏 + 自适应草单。草单基本信息五列，企业四段社会信用代码/海关代码/检验检疫编码/名称。980px 以下改单列，侧栏压到草单上方。

## Elevation & Depth

工作台用色块分层，不用大阴影。草单纸：`0 10px 28px rgba(20, 40, 70, 0.12)`；JG01 纸：`0 12px 28px rgba(0, 0, 0, 0.18)`。

## Shapes

直角为主。单一窗口按钮 2px 圆角。字段 1px `#bfbfbf` 描边、高度 26px。JG01 1px 黑框。

## Components

### Buttons
- **上传：** 金底黑字，无圆角。
- **侧栏次按钮：** 透明、`#7ea0c4` 描边。
- **草单操作条：** `#1677ff` 白字，仿单一窗口，仅「打印」可点。

### Inputs / Fields
- 必填黄、返填灰只读、选填白。标签 12px，右侧用「必填/返填/选填」说明。

### Navigation
- 顶栏两个草单页签。选中态用单一窗口蓝。

### 报关单草单
- 蓝头、国贸单一窗口中英标题、面包屑、黄灰白字段、商品表蓝头、集装箱表。这是主工件，不是皮肤。

## Do's and Don'ts

### Do:
- **Do** 把单一窗口字段底色当填制规范来用。
- **Do** 用宋体横版出 JG01，用雅黑出录入草单。
- **Do** 缺项留空并显示必填黄，不要编造海关编号。

### Don't:
- **Don't** 把草单改成卡片仪表盘或「关务 SaaS」皮肤。
- **Don't** 把仿官方的新增/申报条做成真申报。
- **Don't** 给官方草单换展示字体或圆角卡片。
