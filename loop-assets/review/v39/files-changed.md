# INBOX v39 — 尺码按钮按数据渲染（不再是写死的 4 个）

## 改动：1 个文件，1 行

`src/components/PurchaseArea.tsx`

```diff
- {["XS", "S", "M", "L"].map((s) => (
+ {(product.sizes ?? []).map((s) => s.size).map((s) => (
```

改前按钮是硬编码数组，和产品数据（`sizes: XS, S, M, L, XL` 五条）、尺码表（5 行）、FAQ（"Offered in XS–XL, five sizes"）都对不上，XL 永远选不到。

改后按 `product.sizes` 渲染，有几个码出几个按钮。没有 `sizes` 的产品 `needSize` 为 false，整块尺码区不渲染，不受影响。

**没有动**：价格、文案、尺码表数字、`products.ts` 任何数据、其他产品、样式类名（仍是原来的 `w-12 h-11 border text-sm` 和 `flex gap-2`，未加 `flex-wrap`——5 个按钮共 272px，390px 视口内容区 342px，放得下，不需要动布局）。

## 验证（`pnpm build` 104/104，0 报错）

| 项 | 结果 |
|---|---|
| 毛衣尺码按钮数量 | **5**：XS / S / M / L / XL |
| 按钮 x 坐标 | 20 / 76 / 132 / 188 / 244（最后一个右边缘 292，未超 390） |
| 页面横向溢出 | `scrollWidth 390 == clientWidth 390`，无溢出 |
| 点 XL 后按钮态 | 背景 `rgb(28,26,23)`、文字 `rgb(247,243,236)`、边框同墨色 |
| 点 XL 后标签 | `SIZE` → **`SIZE · XL`** |
| 点 XL 后加购按钮 | 从灰色置灰 → 深色可用，`Please select a size first.` 消失 |
| 全站有尺码按钮的产品 | 仅 `striped-dog-sweater` 1 个（其余 53 个仍为 0，未受影响） |

## 必须报告的一个发现（超出 v39 范围，未擅自改）

**选了码，但尺码进不了购物车。**

`PurchaseArea` 里是 `add(product.slug, qty)` —— **没有传 size**。往下查：

- `CartProvider` 的 `CartLine = { slug: string; qty: number }`，**没有 size 字段**
- `CartDrawer` 用 `key={line.slug}` 渲染，只显示商品名 + 价格 + 数量
- `checkout` 页同样只按 `line.slug` 渲染

截图 `v39-bag-xl.png` 是实证：选了 XL 加购，购物袋显示 *Striped Sweater / $59.99 / 1*，**没有任何地方写 XL**。

后果比 v39 描述的更严重：

1. 不只是 XL 选不了——XS/S/M/L 选了也一样不记录，购物袋里看不出尺码；
2. `key={line.slug}` 意味着**同款不同码会被合并成一行**，数量 +1，而不是两行；
3. 结账时商家收不到尺码，发不出正确的货。

修它要动 `CartLine` 类型、`add()` 签名、去重键、`CartDrawer`、`checkout` 四处，属于数据结构改动，不是"只改按钮逻辑"，所以**这一轮没动**，等 Muse 决定是否开 v40。

## 边界

- `main` 仍 `453e1f2`，未碰、未部署、未提交 Search Console
- 未改 `products.ts`、文案、价格、尺码表数字
- 未改其他 53 个产品的任何数据
