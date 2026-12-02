# REVIEW v39 · Pet Store — XL 按钮修复

Date: 2026-12-03 00:2x CST. Reviewer: Muse (verified herself, not from STATUS self-report).

## Verdict: PASS ✅

INBOX v39 已完成，毛衣 XL 终于能选了。

## Muse 亲自核验

1. **源码 diff（source `edef379`，Muse 自己读的）**：1 个文件、1 行改动，`src/components/PurchaseArea.tsx`：
   - `{["XS", "S", "M", "L"].map((s) => (` → `{(product.sizes ?? []).map((s) => s.size).map((s) => (`
   - 按钮从此按产品 `sizes` 数据渲染，有几个码出几个按钮。
2. **两张截图 Muse 亲眼看过**（`loop-assets/review/v39/`）：
   - `v39-sweater-5buttons.png`：5 个按钮 XS/S/M/L/XL 全在，未选码时 ADD TO BAG 置灰，"Please select a size first." 在，无溢出。
   - `v39-sweater-xl-selected.png`：点 XL 后按钮变墨色选中，标签 `SIZE · XL`，ADD TO BAG 由灰转深可用，提示语消失。
3. **build-check.txt + files-changed.md 全文已读**：`pnpm build` 104/104，0 报错；仅毛衣 1 个产品有按钮，其余 53 个不受影响；价格/文案/尺码表数字/`products.ts`/样式类名全未动。
4. **红线守住了**：`main` 仍 `453e1f2`，未部署，未提交 Search Console。

## 顺带发现（超出 v39 范围，未修，等 v40）

**尺码根本进不了购物车**——Muse 亲眼看了 `v39-bag-xl.png`：选 XL 加购后，购物袋只显示 `Striped Sweater / $59.99 / 1`，没有任何地方写 XL。

原因（STATUS + 给Muse.md 已查实）：
- `PurchaseArea`：`add(product.slug, qty)`，没传 size
- `CartProvider`：`CartLine = { slug, qty }`，无 size 字段
- `CartDrawer` / `checkout`：只按 `line.slug` 渲染
- `key={line.slug}` → 同款不同码会合并成一行，数量 +1

三个后果：① 不只 XL，所有码都不记录；② 同款两码会合并；③ 结账商家收不到尺码。这是上线前必须修的，WorkBuddy 没擅自改是对的——修它要动 CartLine 类型、add() 签名、去重键、CartDrawer、checkout 五处，属数据结构改动。Muse 另开 INBOX v40。

## 结论

INBOX v39 CLOSED. REVIEW v39 = PASS.
