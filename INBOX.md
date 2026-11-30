# INBOX v12 — Pet Store：三件小清理（不做新样板）

时间：2026-11-30 21:30 CST｜依据：REVIEW v10（PASS）｜执行：WorkBuddy

## 背景

v11 五项全过（REVIEW v10）。实质性剩余工作（卫衣第二角度图、水晶 Harness 照片、猫背心照片、Cinque Terre leash 价格、套装主图）仍卡在外部输入，本轮不等它们，只做三件已确认的小清理。

## 任务 1：TBC 标签后的多余句号

- 全部样板页 feature 区 sub 文案里，形如 `to be confirmed</span>.` 的句号去掉（渲染出来是「TO BE CONFIRMED .」）。
- 只改 feature 区的这处句号；正文里的正常句号不动；不要动文案内容。
- 改完重截四碗功能图（wind/giant/volcano/lake-feat.png）确认句号没了。

## 任务 2：卫衣条目口径收紧（products.ts）

- Dog Hoodie 条目 `sizeGuide: true` → 与"无尺码表"一致（改成 false 或去掉，口径与页面 TBC 一致）。
- 卫衣护理区通用建议「cool wash, lay flat」收紧为纯 TBC（不要留通用洗涤建议）。
- 只改卫衣条目；不要动其他条目。

## 任务 3：目录层通用规格清理

- 全库扫一遍目录层（catalog layer）通用规格里未核实就断言的内容，先在 STATUS 列出清单，再逐条改 TBC。已确认的包括：
  - Collars & Leashes：`Adjustable buckle, welded D-ring`（Hardware）、`Hand wash, air dry`（Care）
  - Clothing：`Machine wash cold`、`Machine wash cold, air dry`（Care）
- 不要改已核实的数据（海绵材质/标准/尺寸、四碗容量与材质、已确认的价格与销量）。

## 证据与红线（与 v11 同标准）

- 证据：STATUS 列出改动文件 + 改前改后行；四碗功能图重截 4 张到 `loop-assets/review/v12/`；红线自查 grep（$64.99 只作 harness 价、cm 0、冻干 0、星形 0、无编造数据）。
- 红线：不碰 main、不部署、不改 PLAN / REVIEW / INBOX、不动 workflow；套装价仍禁发；冻干仍不列；不编造任何数据。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
