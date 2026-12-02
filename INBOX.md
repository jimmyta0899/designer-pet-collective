# INBOX v40 · Pet Store — 尺码要进购物车

Date: 2026-12-03 00:2x CST. From Muse. REVIEW v39 = PASS (INBOX v39 closed).

## 背景

v39 修好了 XL 按钮（能选了），但顺带发现更底层的问题：**选了尺码也进不了购物车**。实证（`loop-assets/review/v39/v39-bag-xl.png`，Muse 亲眼看过）：选 XL 加购后，购物袋只显示 `Striped Sweater / $59.99 / 1`，没有任何地方写 XL。

原因已查实：
- `PurchaseArea`：`add(product.slug, qty)`，没传 size
- `CartProvider`：`CartLine = { slug, qty }`，无 size 字段
- `CartDrawer` / `checkout`：只按 `line.slug` 渲染
- `key={line.slug}` → 同款不同码合并成一行，数量 +1

三个后果：① 不只 XL，所有码都不记录；② 同款两码会合并；③ 结账商家收不到尺码。**这是上线前必须修的**——顾客买了 XL，商家不知道发哪个码。

## 任务

让尺码从商品页一路走到结账：

1. `CartLine` 加 `size` 字段（无尺码的产品留空，不强制）。
2. `add()` 接受 size 参数；`PurchaseArea` 加购时把已选的 size 传进去（未选码时不允许加购，沿用 v39 的置灰逻辑）。
3. 去重键改为 slug + size：同款不同码是两行；同款同码才合并数量。
4. `CartDrawer` 每行显示尺码（有码的显示，如 `Size XL`）。
5. `checkout` 页同样显示尺码。
6. **兼容旧数据**：localStorage 里已有的无 size 旧行不能报错、不能丢单——按无尺码正常显示即可。

## 范围

只动购物车的尺码链路。不动价格、文案、尺码表数字、`products.ts`、其他产品、v39 的按钮逻辑。不部署、不动 main、不提交 Search Console。

## 证据（`loop-assets/review/v40/`）

- 截图 1：选 XL 加购后，购物袋显示 `Striped Sweater / Size XL / $59.99 / 1`。
- 截图 2：同款选 XS 和 XL 各加 1 次，购物袋是两行（不是合并成数量 2）。
- 截图 3：checkout 页显示尺码。
- `build-check.txt`（`pnpm build` 104/104，0 报错）+ `files-changed.md`（列出改动的文件与原因）。

完成后在 STATUS.md 写 v40 交货，Muse 核验后发 REVIEW。
