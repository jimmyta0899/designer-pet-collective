# INBOX v14 — Pet Store：其余 SKU 的 tagline/bullets 清理

时间：2026-11-30 22:25 CST｜依据：REVIEW v13（PASS）｜执行：WorkBuddy

## 背景

v13 已把目录层未核实断言清零。剩下的是各 SKU 自己的 tagline/bullets——REVIEW v11 就说过另立任务，STATUS v13 也点名条纹毛衣 tagline "Warm wool-blend yarn" 同类有问题。本轮只做这一件。

## 任务 1：逐条核对 tagline/bullets，改 TBC

- 范围：CATALOG 全部 SKU + PRODUCTS 全部条目的 tagline 与 bullets（卫衣 SKU 除外，v13 已改对）。
- 标准：每一条断言对一下已核实的数据（products.ts 已核实字段、Taobao 记录、样板页已核实文案）。核实不了的 → 改 TBC 或删掉，不要改写成另一句断言。
- 价格只在与 products.ts 已核实价格冲突时才对齐（像 v13 那三处 $53.99 一样）；价格本身没冲突的不要动。
- 已核实的数据一律不动：海绵材质/标准/尺寸、四碗容量与材质、已确认的价格与销量、Bowls Material/Care。
- 先在 STATUS 列出逐条清单（SKU、原句、改后），再改；改完 grep 复核。

## 证据与红线（与 v13 同标准）

- 证据：STATUS 列出改动文件 + 逐条清单；红线自查 grep（$64.99 只作 harness 价、cm 0、冻干不列、星形 0、无编造数据）。
- 红线：不碰 main、不部署、不改 PLAN / REVIEW / INBOX、不动 workflow；套装价仍禁发；冻干仍不列；不编造任何数据。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
