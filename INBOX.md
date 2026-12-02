# INBOX v37 — Pet Store（退货页链接 + 运费承担方 + schema 地址 + 去掉 ships from China）

**依据：** REVIEW v36（2026-12-02 09:17，退货地址 PASS，INBOX v35 链接仍 REWORK 2/3）+ Jimmy 2026-12-02 09:29 指示「不写 ships from China，因为之后加别的国家品牌」。

**本 INBOX 包含 v35 剩余的链接返工项；v35 随 v37 一并关闭。**

---

## Task 1 · 退货页链接（v35 REWORK 2/3，仍未修）

- 退货页 "How to start"（`src/app/pages/[slug]/page.tsx:25`）的「the form on our Contact page」仍是纯文字。
- **改法：** 给 block 类型加一个可选的链接字段（例如 `link: { label: "Contact page", href: "/pages/contact/#form" }`），模板在 `p` 文案后渲染该链接；或对退货页 "How to start" 一块单独渲染 `<Link href="/pages/contact/#form">`。任选一种，**以渲染出的页面为准**：退货页上 "Contact page" 几个字必须是可点的链接，点开到 `/pages/contact/#form`。
- **验收：** 退货页截图（移动端 + 桌面）显示 "Contact page" 为链接样式（下划线/可点），并附内置 HTML 里该链接的 `href="/pages/contact/#form"` 证据。

## Task 2 · 退货运费承担方 + Organization schema 地址（REVIEW v36 裁决）

1. **运费承担方（补一行）：** 在退货页 `Return address` 块之后加一行：`Return shipping: if the item is defective or wrong, we cover it; otherwise, return shipping is on you.`（Jimmy 07:02 已定：非质量问题顾客付、质量问题店里付。）
2. **Organization schema：** 在 `Organization` JSON-LD 的 `postalAddress` 加上退货地址 `933 64th St, Brooklyn, NY 11219, USA`（结构化数据，不显示在页面上）。contact / terms / privacy 页面不加地址。

## Task 3 · 去掉全部 China / Chinese（Jimmy 09:29 + 09:31 指示）

**原因：** 之后会加别的国家品牌，整站不写死中国。Jimmy 09:31 确认「都去掉吧」——发货地和品牌产地都去掉。

**9 处，逐项改：**

| 文件 | 旧文案 | 新文案 |
|---|---|---|
| `src/app/pages/[slug]/page.tsx:8`（shipping intro） | `We ship directly from our brand partners in China to customers in the United States.` | `We ship directly from our brand partners to customers in the United States.` |
| `src/app/pages/[slug]/page.tsx:10`（shipping Delivery time） | `Tracking is provided as soon as your order leaves China.` | `Tracking is provided as soon as your order ships.` |
| `src/app/pages/[slug]/page.tsx:41`（about intro） | `Two Chinese designer brands, now in the US. Designer pet goods, reachable prices.` | `Two designer brands, now in the US. Designer pet goods, reachable prices.` |
| `src/app/pages/[slug]/page.tsx:43`（about "What The Collected is"） | `The Collected is a US store for two Chinese designer pet brands: RowRowland and MMCHOKK. It sells designer pet goods at reachable prices — feeding bowls from one brand, pet fashion from the other — in a single place.` | `The Collected is a US store for two designer pet brands: RowRowland and MMCHOKK. It sells designer pet goods at reachable prices — feeding bowls from one brand, pet fashion from the other — in a single place.` |
| `src/app/pages/[slug]/page.tsx:46`（about "Why we import them"） | `Both brands are designed in China and were not previously sold in the US. We bring them in directly from the brands, so the pieces you buy here are the same ones their own customers get — not private-label copies.` | `Both brands were not previously sold in the US. We bring them in directly from the brands, so the pieces you buy here are the same ones their own customers get — not private-label copies.` |
| `src/app/pages/[slug]/page.tsx:47`（about "How it ships"） | `Every order ships from China and typically arrives in 5–11 days.` | `Every order ships directly from our brand partners and typically arrives in 5–11 days.` |
| `src/app/checkout/page.tsx:21` | `and send tracking once it ships from China — typically within 5–11 days.` | `and send tracking once it ships — typically within 5–11 days.` |
| `public/llms.txt:24` | `Ships from China, 5-11 days.` | `Ships from our brand partners, 5-11 days.` |
| `src/app/page.tsx:44`（home） | `Free shipping over $50 · Ships from China, 5–11 days` | `Free shipping over $50 · Ships in 5–11 days` |

**验收：** 全站可见文案 `China` / `Chinese` 命中 0（不分大小写；端点代码 `info@christopherbu.com` 中的国家无关，不计）。附 grep 证据 + shipping/about/checkout/home 截图。品牌介绍块（products.ts）经核查无 China / Chinese，无需改。

---

## 红线

- 不部署、不推 main、不提交 Search Console。
- 不改 30 天窗口、退款 5–10 个工作日、WhatsApp、表单、毛衣尺码。
- 不编造。地址、价格、政策只用已确认的事实。
- Task 3 只改 Task 3 表格里的 9 处文案，不动品牌名（RowRowland / MMCHOKK）、设计师名（Patrick Kong / Wang Yuan）、奖项（Pentawards / Grazia / ELLE）、认证（PETA）。

## 验收（全部）

- 退货页 "Contact page" 为真链接（Task 1 证据）。
- 运费承担方一行在退货页；schema 含 postalAddress（Task 2）。
- 9 处 China / Chinese 已改，grep 0 命中（Task 3）。
- `pnpm build` 通过；截图（退货页、shipping 页、about 页、checkout、home）齐全。
- 未部署、未推 main。
