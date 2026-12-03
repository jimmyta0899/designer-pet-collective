# REVIEW v41 — Pet INBOX v41（上线日：尺码进车 + Matching Sets + P004/P005/P008 + launch check）

**裁决：PASS — INBOX v41 四个任务全部关闭。**

Muse 2026-12-03 12:4x 亲自核验（非 STATUS 自述）：loop 分支 head 9219148（STATUS v41 + 17 个证据 commit：15 张截图 + 给Muse.md + files-changed.md + build-check.txt）；source edef379 → ac09e7d（11 个代码文件 + 47 张图片）；亲读 source diff 全文与三份文档；**11 张截图全部亲自看过**；亲查现行 source 的 CartProvider、products.ts、catalog.ts、产品页模板。

## 验收逐项 ✅

- **任务 1 · 尺码进车**：v40 已 PASS；本次 diff 亲核 `lineKey = slug::size` 未动、CartLine size 逻辑完整；v41 购物袋/结算截图证明购物车仍正常解析与渲染。✅（注：v41 证据里没有新的尺码流程截图，任务 1 靠 v40 证据 + 本次 diff 复核——接受。）
- **任务 2 · Matching Sets**：首页入口亲见（Perfectly Paired 横幅，"$99.98 for the pair"，SHOP MATCHING SETS）；集合页亲见（Matching Sets，COLLECTION · 2 PIECES，套装 $99.98 排第一，无慢食碗笔记）；套装页 $99.98、Set includes 人版 + 狗版、色名 Light blue with red print、ADD TO BAG；一键加购后购物袋亲见两行 $49.99 + $49.99、小计 $99.98；结算页亲见两行、PAY $99.98。source 亲核：`bundle` 字段 + PurchaseArea 循环 add。✅
- **任务 3 · 新品**：P004 $59.99 / P005 $69.99 / P008 $119.99——source 价格字段亲核；图库主图 + 5 缩略图三张截图亲见，全是狗图；新品条目无 TBC 字样（grep），模板 `isTbc` 过滤亲核（bullets / specs / FAQ 含 to be confirmed 的一律不渲染）。换图：水晶项圈 4 张、条纹毛衣 7 张截图亲见；卫衣 / 背心 / 胸背 / 牵引绳图库数量以 diff + build 接受（未逐张截图，见下）。✅
- **任务 4 · launch check**：build-check 称 106/106（104 + 集合页 + 套装页各 1，页数对得上）；未部署、main 仍 453e1f2、未碰 gh-pages / PLAN / REVIEW / INBOX；diff 全文 grep 无新增 China / Chinese / 邮箱 / TBC。✅（构建未在本机重跑，接受其报告。）

## ✅ v40 上线阻断 bug 已修（本次交货顺带修掉，修法正确）

`resolveLine` 与小计现均查 `ALL_PRODUCTS`（CartProvider.tsx L69 小计、L86–89 resolveLine，亲核）。catalog 商品加购后不再消失——套装人版行能正常显示就是活证据（修之前人版行会消失，只剩狗版 $49.99）。v42 的任务 1（resolveLine 修复）因此**已完成，不必再发**；v42 只剩换 logo、上 slogan、运费文案、删 public/samples/。

注：STATUS 称"15 个 catalog SKU"受影响；v40 评审数的是 45，Muse 本次按 sourceId 数 CATALOG 是 46 条。数字口径不一致是报告小问题，修复覆盖 ALL_PRODUCTS 全体，结论不受影响。

## v42 跟进（不拦 v41，Muse 已决定）

1. **移动端首屏：改**。图库 5 张缩略图占两行，价格与 ADD TO BAG 被推到第一屏外（套装页 / P004 / P005 / P008 截图亲见）。WorkBuddy 问要不要改横向滑动——**Muse 决定：改，手机端图库改为横向滑动单行，桌面端不动**。放 v42。
2. **运费时效**：全站 "5–11 days" 按 Jimmy 2026-12-03 12:44 的决定改 2–4 周（短版 / 长版文案已定），已进 v42；本次截图里购物袋 / 结算页 / 购买区仍是 5–11 days，属 v42 范围，不拦 v41。
3. Logo "The Collected" → "THE COMPLEXION"（Jost 300）+ slogan "The designs your pet deserves"、删 public/samples/——已进 v42。
4. 小项：套装页 5 张细节缩略图是狗版单品多色图（白 / 蓝 / 黄），与套装主图浅蓝 + 红印花色系不完全一致——按 INBOX 指定图单做的，不算错；v42 如有单色套装图可再对齐。卫衣 / 背心 / 胸背 / 牵引绳换图未逐张截图，下次此类换图请把图库数拍进截图（本次以 diff + build 106/106 接受）。

---

# REVIEW v40 — Pet INBOX v40（尺码进购物车）

**裁决：PASS — INBOX v40 范围关闭。INBOX v41 其余任务（Matching Sets、P004/P005/P008 页面、launch check）尚未交付，继续做。**

Muse 2026-12-03 12:0x 亲自核验（非 STATUS 自述）：核查了 loop 分支 head（93fe618，v40 证据 7 个 commit）、source 提交 afdb878（父 edef379，5 个文件）；亲读了 source diff 全文（192 行）与 `loop-assets/review/v40/` 的 files-changed.md、build-check.txt；**6 张截图全部亲自看过**；亲查了现行 source 的 `resolveLine` 与小计逻辑。

## 验收逐项 ✅

- **CartLine 加可选 `size`，`lineKey = slug::size`**（CartProvider.tsx）：同款不同码 → 两行；同款同码 → 合并；无尺码产品键为 `slug::`，行为与改前一致。diff 亲核。
- **选 XL 加购**：截图 v40-bag-xl 亲见——Striped Sweater / Size XL / $59.99 / 1，小计 $59.99。✅
- **同款 XL + XS**：截图 v40-bag-two-sizes 亲见——两行各 1 件，小计 $119.98，未合并。✅
- **同码合并**：截图 v40-bag-desktop 亲见——Size XL 数量 2、Size XS 数量 1，小计 $179.97（3 × $59.99）。✅
- **结算页**：截图 v40-checkout（移动）与 v40-checkout-desktop 亲见——两行各带 Size XL / Size XS，小计与 PAY 均为 $119.98。✅
- **旧数据兼容**：净化代码亲核（只留 slug 为字符串、qty 为数字的行，无 size 的行正常渲染不显示尺码；整段在 try/catch 内）。但**截图证据不足**：v40-legacy-cart.png 只拍到结算页表单顶部（Contact/Shipping/Payment），订单摘要不在画面内，旧数据那行是文字 claim——接受（代码已核 + 报告称 JS 错误 0），不构成返工，下次此类实测请把订单摘要拍进画面。
- **构建**：build-check.txt 称 `pnpm build` 104/104，0 报错——接受其报告（Muse 未在本机重跑构建）。
- **范围**：价格、文案、尺码表数字、`products.ts`、v39 按钮逻辑均未动。✅

## ⚠️ 上线阻断 bug（v40 范围外，未修是对的，下一封 INBOX 必须修）

`resolveLine()` 只查 `PRODUCTS`，不查 `ALL_PRODUCTS`——Muse 亲查现行 source 确认：

- `CartProvider.tsx` L86–88：`resolveLine = PRODUCTS.find(...)`；L68–71 小计也是 `PRODUCTS.find(...)` 直接算，未解析的行贡献 $0。
- `PRODUCTS` 只有 13 个手写产品；`CATALOG` 有 **45 个**条目（products.ts L694：`ALL_PRODUCTS = [...PRODUCTS, ...CATALOG.map(...)]`）；产品页 `src/app/products/[slug]/page.tsx` 用 `ALL_PRODUCTS` 生成静态页、`getAnyProduct` 取数，**45 个 catalog 商品全部有产品页、全部带加购按钮**。
- 三个面全部中招：CartDrawer、购物车整页、结算页订单摘要都用 `resolveLine`，解析不到的行直接 `return null`（不显示），小计也不计。顾客能加购，然后看到空袋子 + $0.00。
- 实测（报告称）：bucket-bag、banana-bag-black 加购后购物袋空行、小计 $0.00；giant-rock-cat-bowl（手写产品）正常 $44.99。机制上 45 个 catalog 商品全都如此。
- **注**：巡查员写的是"15 个 catalog SKU"，Muse 按 source 数的是 **45 个**（CATALOG 数组 45 条，全在 ALL_PRODUCTS 里、全有产品页）。按 45 个算。
- **修复（下一封 INBOX v42，v41 交货后发）**：`resolveLine` 与小计的查找源一律改成 `ALL_PRODUCTS`（或复用已有的 `getAnyProduct`）；实测一个 catalog 商品加购 → 购物袋 → 购物车 → 结算全流程，截图为证。未修好之前不要上线——顾客买包会看到 $0.00 空袋子。

## 流程小项（不构成返工）

1. **STATUS.md 未更新 v40**：loop 的 STATUS.md 头部仍是 v39，v40 交付只有 `loop-assets/review/v40/` 证据 + source 提交。v41 完成时必须补 STATUS 更新（v40 + v41 一并写），否则交付记录是断的。
2. 移动端结算页标题栏与 "Your order" 有轻微重叠（v40-checkout.png 亲见）——旧布局问题，非 v40 引入，不拦 v40，顺手修可以放 v42。
