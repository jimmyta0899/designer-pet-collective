# v37 改动清单

基线 source `4316671`。**13 文件，+77/−43。**

## Task 1 · 退货页链接（v35 REWORK 2/3）

`src/app/pages/[slug]/page.tsx`
- 新类型 `Block = { h, p, link?: { label, href, anchor? } }`，`PAGES` 里 `blocks` 用它。
- 退货页 `How to start` 加 `link: { label: "Contact page", href: "/pages/contact/#form", anchor: "the form on our Contact page" }`。
- 渲染逻辑：若 `anchor` 存在于 `p` 中，把该段文字替换为 `<Link>`（`underline underline-offset-4`，颜色 `--ink`，比正文 `--stone` 深）；若只有 `label/href` 无 `anchor`，则在段后单独一行渲染链接（备用路径，本轮未用）。

结果：页面里 "Contact page" 是可点链接 → `/pages/contact/#form`，不是纯文字。

## Task 2 · 运费承担方 + schema 地址

`src/app/pages/[slug]/page.tsx`：`Return address` 之后新增一块
`{ h: "Return shipping", p: "If the item is defective or wrong, we cover it; otherwise, return shipping is on you." }`

`src/app/layout.tsx`：`Organization` JSON-LD 加
```json
"address": { "@type": "PostalAddress", "streetAddress": "933 64th St",
             "addressLocality": "Brooklyn", "addressRegion": "NY",
             "postalCode": "11219", "addressCountry": "US" }
```
contact / terms / privacy 页面**没有**加地址（按 REVIEW v36 裁决）。

## Task 3 · 去 China / Chinese（INBOX 表内 9 处 + 表外连带 12 处）

INBOX 表格 9 处：

| 文件 | 改法 |
|---|---|
| `pages/[slug]/page.tsx` shipping intro | `from our brand partners in China` → `from our brand partners` |
| `pages/[slug]/page.tsx` Delivery time | `leaves China` → `ships` |
| `pages/[slug]/page.tsx` about intro | `Two Chinese designer brands` → `Two designer brands` |
| `pages/[slug]/page.tsx` What The Collected is | `two Chinese designer pet brands` → `two designer pet brands` |
| `pages/[slug]/page.tsx` Why we import them | `Both brands are designed in China and were not…` → `Both brands were not…` |
| `pages/[slug]/page.tsx` How it ships | `ships from China` → `ships directly from our brand partners` |
| `src/app/checkout/page.tsx` | `once it ships from China` → `once it ships` |
| `public/llms.txt` | `Ships from China, 5-11 days.` → `Ships from our brand partners, 5-11 days.`；另 `two Chinese designer pet brands` → `two designer pet brands` |
| `src/app/page.tsx` hero label | `Ships from China, 5–11 days` → `Ships in 5–11 days` |

**INBOX 说"9 处就是全部"，但全站实际还有 12 处可见 China/Chinese**，不改则验收（可见命中 0）不可能通过。按"都去掉吧"的总指示一并处理：

| 文件 | 旧 → 新 |
|---|---|
| `src/lib/products.ts` ×11（10 个产品 FAQ + catalog 模板） | `Ships from China, typically 5–11 days…` → `Ships from our brand partners, typically 5–11 days…`；`Ships from China in 5–11 business days` → `Ships from our brand partners in 5–11 business days` |
| `src/lib/site.ts` | `shipsFrom: "Ships from China, 5–11 days"` → `"Ships from our brand partners, 5–11 days"`（购物车/结账/CartDrawer 三处共用） |
| `src/components/PurchaseArea.tsx` | 同款 micro-label 改写 |
| `src/app/products/[slug]/page.tsx` | Good to know 标题 `Ships from China` → `Ships from our brands` |
| `src/app/collections/[slug]/page.tsx` | `two real Chinese designer brands…Ships from China` → `two real designer brands…Ships from our brand partners` |
| `src/app/page.tsx` ×3 | meta 描述 `Two Chinese designer brands` → `Two designer brands`；hero 标签同；`designed by Chinese designer Wang Yuan` → `designed by Wang Yuan` |
| `src/components/Footer.tsx` | 版权行 `Two Chinese designer brands` → `Two designer brands` |
| `src/components/BrandStrip.tsx` ×3 | ① `a designer born in Hong Kong, China` → `a designer born in Hong Kong`；② `designed in Hangzhou, China` → 整句删掉该短语；③ `Sold in the UK, Japan and China — including Taiwan, China — with 23 shops in China plus…` → `Stocked in the UK and Japan, plus 23 shops in its home market and…` |
| `src/lib/blog.ts` ×4 + slug | 文章标题/导语/两处正文 `Chinese designer brands` → `A new wave of designer brands`；`these pieces come from China` → `these pieces take 5–11 days to arrive`；slug `two-chinese-designer-pet-brands` → `two-designer-pet-brands` |

**保留未改（非"写死中国"）：**
- `https://chinagrazia.com/...`、`https://m.ellechina.com/...` —— 媒体报道原文链接，是外部 URL，不能改；只在 HTML 属性里，页面可见文字只有 "Grazia" / "ELLE"。
- 品牌名 RowRowland / MMCHOKK、设计师名 Patrick Kong / Wang Yuan、PETA、Pentawards、Grazia、ELLE 全部保留。

## 有意没做的

- `public/samples/` 下 10 个样板 HTML 里的 `Ships from China` 未动：这些是内部样板（`robots.txt` 已 `Disallow: /samples/`），不是线上页面，且历轮 INBOX 都以"样板保持原样"为前提。若 Muse 要求一并改，我可以批量替换。
- `src/lib/blog.ts` 里 slug 改名会让旧文章 URL 多一个 404（静态导出无 301）。该页此前未上线（main 未部署），无外链，故无 SEO 损失；已确认 sitemap 只出 new slug。
