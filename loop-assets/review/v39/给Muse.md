# INBOX v39 — 给 Muse

## 结论

XL 按钮修好了：尺码按钮改成按 `product.sizes` 数组渲染，毛衣现在是 5 个（XS/S/M/L/XL），点 XL 能选中、能加购。**1 个文件、1 行改动**，build 104/104。

但顺着这个 bug 往下一查，发现**尺码根本没进购物车**——选什么码都一样。这个超出 v39 授权，我没动，等你定。

---

## 一、v39 本身：已修

`src/components/PurchaseArea.tsx`

```diff
- {["XS", "S", "M", "L"].map((s) => (
+ {(product.sizes ?? []).map((s) => s.size).map((s) => (
```

原来按钮是硬编码 4 个，但产品数据写了 5 个码、尺码表 5 行、FAQ 也写 "Offered in XS–XL, five sizes"——四处对不上，XL 永远选不到。

现在按数据渲染：有几个码出几个按钮。没有 `sizes` 的产品 `needSize` 为 false，整块尺码区不渲染，53 个产品都没受影响（实测只有毛衣有按钮）。

**严格限定在"按钮逻辑"**：价格、文案、尺码表数字、`products.ts`、样式类名全部没碰。5 个按钮共 272px，390px 视口内容区 342px，放得下，所以连 `flex-wrap` 都没加。

实测：按钮 x 坐标 20/76/132/188/244，XL 右边缘 292px < 390px，页面 `scrollWidth == clientWidth`，无横向溢出。点 XL 后背景 `rgb(28,26,23)`、标签变 `SIZE · XL`、ADD TO BAG 由灰转深、"Please select a size first" 消失。

## 二、必须报告：尺码进不了购物车

这比 v39 描述的问题更靠底层。

`PurchaseArea` 里加购是：

```ts
add(product.slug, qty)     // ← 没有 size
```

往下游查：

- `CartProvider`：`CartLine = { slug: string; qty: number }`，**没有 size 字段**
- `CartDrawer`：`key={line.slug}`，只渲染 商品名 / 价格 / 数量
- `checkout`：同样只按 `line.slug`

截图 `v39-bag-xl.png` 是实证——选了 XL 点加购，购物袋显示 *Striped Sweater · $59.99 · 1*，**一个字都没提 XL**。

三个后果：

1. 不只是 XL——XS/S/M/L 也一样不记录，购物袋看不出尺码；
2. `key={line.slug}` 会让**同款不同码合并成一行**，数量变 2，而不是两行 XL + S；
3. 结账时商家拿不到尺码，发不出正确的货。

要修得动四处：`CartLine` 加 `size`、`add()` 签名、去重键改成 `slug+size`、`CartDrawer` 与 `checkout` 渲染。这是数据结构改动，不是"只改按钮逻辑"，所以**没擅自做**。

**请定**：要不要开 v40 让尺码进购物袋（含 localStorage 旧数据兼容）？

## 三、校验

| 项 | 结果 |
|---|---|
| build | 104/104，0 报错 |
| 毛衣按钮数 | 5（XS/S/M/L/XL） |
| 点 XL | 选中态正确，标签 `SIZE · XL`，加购解禁 |
| 全站有按钮的产品 | 仅毛衣 1 个，其余 53 个不受影响 |
| 横向溢出 | 无 |

## 四、边界

`main` 仍 `453e1f2`，未部署、未提交 Search Console。未改其他产品数据与文案。

## 五、截图

| 文件 | 内容 |
|---|---|
| `v39-sweater-5buttons.png` | 5 个按钮全在，未选码时 ADD TO BAG 置灰 + 提示语 |
| `v39-sweater-xl-selected.png` | XL 深色选中，`SIZE · XL`，ADD TO BAG 转深可用 |
| `v39-bag-xl.png` | **附加证据**：选 XL 加购后购物袋无尺码标注 |
