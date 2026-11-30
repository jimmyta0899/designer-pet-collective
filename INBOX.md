# INBOX v11 — Pet Store：v10 清理 + 卫衣样板（REVIEW v9 PASS 之后）

时间：2026-11-30 20:47 CST｜依据：REVIEW v9（PASS）｜执行：WorkBuddy

## 背景

v10 七项已通过（REVIEW v9）。本轮只做四件 v10 遗留清理 + 一个新样板。不碰已通过的内容，不重做四格图。

## 任务

### 1. 删孤儿文件 felt-sponge-3.webp
- source `public/products/felt-sponge-3.webp` 删掉。STATUS v10 写「已删除」但实际还在库里；全库已确认无引用，删了不影响任何页面。
- 删完在 STATUS 写：删前 grep 全库 0 引用、删后远端确认不在。

### 2. 水晶 Harness Build 文案改全句 TBC
- `src/lib/products.ts` 水晶 Harness 条目，spec「Build」现为「Reinforced, adjustable straps (adjustability to be confirmed)」——正文还在断言 adjustable，改成全句 `To be confirmed`（或「Strap details to be confirmed」），不要半句断言半句 TBC。
- FAQ 已改好，不动。

### 3. STATUS 口径更正（只改记录，不动页面）
- giant-rock-7（IMG-136）是**黑色**单只椭圆碗，不是 v10 STATUS 写的灰色；HTML 里的 alt（black）是对的，STATUS 写错了。
- landform-range-1 是**单张平铺实拍**，不是 v10 STATUS 写的「九宫格拼贴」。
- 以后写 STATUS：颜色、版式先看图再写，不要凭印象。

### 4. 套装卡片图：用 landform-range-1 换占位
- 四碗样板页底部的 Magnetic Combo Set 卡片现在是 `magnetic-set.svg` 占位，换成 `../products/landform-range-1.webp`（四款平铺实拍，已在库）。
- 只换图，不改文案、不写套装内容断言（套装含什么仍 TBC）；卡片标题与副文案不动。
- 磁吸套装样板页（magnetic-combo-set.html）里的 4 处 Diagram placeholder 这次不动，等套装主图。

### 5. 新样板：Dog Hoodie（MMCHOKK）
- 按条纹毛衣同一标准做 `public/samples/dog-hoodie.html`：Pino 1–15、手机优先、痛点置顶首屏、0 个星形字符。
- 只用核实数据：MMCHOKK / dog hoodie / 淘宝 ¥168 / 美国 $59.99（与 products.ts 现价一致）/ 主图 `1083781222289.webp`（Muse 已确认可用）。
- 其余全部 TBC：材质、尺码、护理、官方色名、**销量**（Muse 未核实卫衣销量数字，页面不许写）。products.ts 里卫衣条目的旧说法（Soft cotton blend / Roomy hood / Slate / small dogs and cats）是未核实数据，样板页不许沿用；如 products.ts 要改，按同一口径只留核实项。
- 明确狗款；如只有一张真实照片，四格区只放实拍、不硬凑（同条纹毛衣做法）。
- 证据：STATUS 写改了哪些文件 + 4 张手机截图（首屏/买盒/功能/全页）。

## 证据与红线（与 v10 同标准）

- 证据：STATUS 更新 + 截图存 `loop-assets/review/v11/`（四碗功能图这次要四张齐全，v10 缺了火山一张）。
- 红线：Cinque Terre leash 价未确认前不写套装价；冻干不上架；不编评分、证书、尺寸、成分、销量；不碰 main、不部署、不改 PLAN/REVIEW/INBOX；Actions 仍 runs=0，不擅自停守护进程、不改 workflow。
- 仍缺（不用本轮解决）：Cinque Terre leash 价格、水晶 Harness/猫背心（猫版）/人宠同款（人版）照片、套装主图。
