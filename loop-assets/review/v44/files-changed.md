# v44 files changed

source: `fd6cd41` → (this delivery)

## Modified (10)

| 文件 | 改了什么 |
|---|---|
| `src/lib/products.ts` | 四款碗尺寸/容量/实重/含底座进 specs；替换装结构 `refills`；套装内容改为 1 base + 1 bowl；隐藏重复碗 SKU（`LISTED_PRODUCTS` / `getCartProduct`）；未用 N 图接入图库；Lake 色块 hex 改紫；海绵 34 g |
| `src/lib/catalog.ts` | 4 个 $18.99 碗 SKU 改为隐藏替换装（Giant Rock / Wind Erosion / Volcano PP refill）；Lake 两条重复记录隐藏并指向 Lake 主页面；新增 `hidden` / `parentSlug` |
| `src/components/PurchaseArea.tsx` | 新增 Format 选择器：Standard / PP refill $18.99 / 不锈钢或硅胶 refill（价格 TBD，禁用）；价格与加购随选择变化；套装主按钮带上 landform |
| `src/components/MagneticBuilder.tsx` | 从「4 landforms + base」改为「1 base + 1 landform」；四个 landform 可点选；不再承诺盒内四碗 |
| `src/components/CartProvider.tsx` | `CartLine` 加 `variant`，lineKey 含 variant；套装 landform 进购物袋 |
| `src/components/CartDrawer.tsx` | 显示 landform；隐藏 refill 链接回父产品页；运费文案 |
| `src/app/cart/page.tsx` | Total → `Total before shipping` + 运费另计说明；显示 landform；refill 链接回父页 |
| `src/app/checkout/page.tsx` | 空袋态 `<p>` → `<h1>`；Total → `Total before shipping`；运费 `Charged separately`；显示 landform |
| `src/app/products/[slug]/page.tsx` | 静态页只用 `LISTED_PRODUCTS`；related 排除隐藏 SKU；运费信任段改成「bag total is before shipping」 |
| `src/app/sitemap.ts` | 只用 `LISTED_PRODUCTS`，隐藏 refill / 重复页不进 sitemap |

## Added (3)

- `site-loop/loop-assets/review/v44/dsh-缺图清单.md` — 10 项缺图，交 dsh 补采
- `site-loop/loop-assets/review/v44/supplier-availability-check.md` — 供货异常核实问题清单（待供应商回复）
- `site-loop/loop-assets/review/v44/*.png` — 8 张移动端证据截图

## 页面数量

- build **101/101**（v43 为 106；本轮隐藏 5 个碗 SKU：Giant Rock / Wind Erosion / Volcano 三个 $18.99 refill 重复页 + Lake 两条重复记录）
- 隐藏页不在 sitemap、不进集合/品牌/related；`/products/landform-lake/` 实测 404

## 未动

- 未部署、未推 main、未 force push、未改 PLAN / REVIEW / INBOX
- 未改价格（除隐藏 refill 沿用已有 $18.99）；未编不锈钢/硅胶价格
- 未编 Lake 容量；未编尺码/面料/颜色
- `IMAGE-PROVENANCE.csv` 未动：本轮接的是仓库已有 N 图，不是新采集
