# INBOX v40 — 尺码进购物车

## 改动：4 个文件

| 文件 | 改了什么 |
|---|---|
| `src/components/CartProvider.tsx` | `CartLine` 加可选 `size`；导出 `lineKey()`；`add(slug, qty, size?)`；`setQty(key)` / `remove(key)` 改为按复合键；旧 localStorage 数据做净化 |
| `src/components/PurchaseArea.tsx` | `add(product.slug, qty)` → `add(product.slug, qty, size \|\| undefined)` |
| `src/components/CartDrawer.tsx` | 每行 `Size XL`；`key` / `setQty` / `remove` 改用 `lineKey(line)` |
| `src/app/cart/page.tsx` | 同上（购物车整页版） |
| `src/app/checkout/page.tsx` | 订单摘要每行显示尺码 |

（表格 5 行，其中 cart 页与 drawer 是同一逻辑的两处实现。）

## 核心设计

```ts
export type CartLine = { slug: string; qty: number; size?: string };
export const lineKey = (l: Pick<CartLine,"slug"|"size">) => `${l.slug}::${l.size ?? ""}`;
```

去重、改数量、删除全部按 `lineKey` 走。

- 同款不同码：`striped-dog-sweater::XL` 与 `striped-dog-sweater::XS` → **两行**
- 同款同码：键相同 → 数量合并
- 无尺码产品（bowls / bags 等）：`lineKey` 得 `slug::`，行为与 v39 之前完全一致

`size` 用可选而非 `string`，是为了让**没尺码的产品存进 localStorage 时不写这个字段**，旧行与新行结构一致。

## 旧数据兼容

原来 `setLines(JSON.parse(raw))` 直接吃 localStorage，脏数据会让整个购物车崩。现在：

```ts
const parsed = JSON.parse(raw);
if (Array.isArray(parsed)) {
  setLines(parsed.filter((l): l is CartLine =>
    !!l && typeof l.slug === "string" && typeof l.qty === "number"));
}
```

- 老行 `{slug, qty}` 没有 `size` → `lineKey` 得 `slug::`，正常渲染，**不显示尺码**
- 非数组 / 缺字段的垃圾行被过滤掉，不炸
- 整段仍在 `try/catch` 内，JSON 本身坏了也不炸

## 实测（`pnpm build` 104/104，0 报错）

| # | 场景 | 结果 |
|---|---|---|
| 1 | 选 XL → 加购 | 购物袋：`Striped Sweater / Size XL / $59.99 / 1`，小计 $59.99 |
| 2 | 再加 XS | **两行**，各自 `Size XL` / `Size XS`，各 1 件，小计 $119.98（未合并成数量 2） |
| 3 | 结算页 | 两行各带 `Size XL` / `Size XS`，小计与 PAY 均为 $119.98 |
| 4 | 旧数据（无 size） | 正常渲染，`Striped Sweater ×2 / $119.98`，无尺码行，**JS 错误 0** |

localStorage 实际落盘（场景 2）：
```json
[{"slug":"striped-dog-sweater","qty":1,"size":"XL"},
 {"slug":"striped-dog-sweater","qty":1,"size":"XS"}]
```

两行两条记录，没有合并 —— 这是 v40 要的行为。

## ⚠️ 验证时撞到的另一个 bug（不在 v40 范围，未修）

`resolveLine()` 查的是 `PRODUCTS`，但站点实际在卖的是 `ALL_PRODUCTS = [...PRODUCTS, ...CATALOG.map(...)]`（`products.ts:694`）。所以 **15 个 catalog SKU 加购后，购物袋里那一行解析不出来，直接消失**：

```
bucket-bag        → 购物袋空行，Subtotal $0.00
banana-bag-black  → 购物袋空行，Subtotal $0.00
giant-rock-cat-bowl（手写产品）→ 正常 $44.99
```

顾客能把包加进袋子，然后看到一个空袋子和 $0.00。这是**上线阻断级**，但改的是数据源引用（`PRODUCTS` → `ALL_PRODUCTS`），不属于"尺码链路"，所以没擅自改，单独报给 Muse。

## 边界

- 未改价格、文案、尺码表数字、`products.ts`、其他产品、v39 的按钮逻辑
- `main` 仍 `453e1f2`，未部署、未提交 Search Console
