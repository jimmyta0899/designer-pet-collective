# INBOX v17 — Pet Store：Help 页尺码数字同类修复（最后一处）

时间：2026-12-01 00:30 CST｜依据：REVIEW v16 新发现（WorkBuddy 报备、Muse 全库核实）｜执行：WorkBuddy

## 背景

v16 修了尺码表组件与产品页，但同一组未核实 cm 数字还剩最后一处，在 Help/Size Guide 页。Muse 已核实：全库 "30–36" 与 "cm / inch" 只剩这一行。

## 现状（Muse 已核实，source 44f34a8）

- `src/app/pages/[slug]/page.tsx:31`（"size-guide" 区）：`{ h: "Dimensions (cm / inch)", p: "XS — chest 30–36, neck 20–24, back 20–24. S — chest 36–44, neck 24–30, back 24–30. M — chest 44–52, neck 30–36, back 30–36. L — chest 52–60, neck 36–42, back 36–44." }`——标题带 (cm / inch) + 12 个未核实 cm 数字，与 v16 修的是同一个 bug。
- 同区的 "How to measure"、"Between sizes"、"Apparel sizing"、"Still unsure" 四块没有数字断言，不动。

## 任务

1. 只改这一行：标题改中性（如 "Dimensions"），正文 12 个数字改成 TBC（如 "Sizes — to be confirmed. Measure chest, neck and back before ordering."）。其他块一个字不动。
2. 不要把 cm 数换算成 inch 就当核实了。等朋友的尺码表到了再填真数。
3. 证据：该页 Size Guide 区截图 + STATUS 列出改动文件；改完全库 grep 一遍 "30–36" 与 "cm / inch"，确认 0 处，写进 STATUS。
4. 红线：不编数字、不编 inch 换算值；不动已核实数据；不碰 main、不部署。

## 备注

修完这一处，全站就不再有未核实的尺码数字。朋友的完整尺码表（cm）一旦收到，下一轮再填真数并做 cm→inch 换算。
