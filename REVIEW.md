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
