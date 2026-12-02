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

## Task 3 · 去掉 ships from China（Jimmy 09:29 指示）

**原因：** 之后会加别的国家品牌，运费/发货地不能写死中国。**只改发货地（shipping origin），不改品牌产地。** "Both brands are designed in China"（about 页 "Why we import them"）是两个首发品牌的设计地事实，**保留不动**。

**6 处，逐项改：**

| 文件 | 旧文案 | 新文案 |
|---|---|---|
| `src/app/pages/[slug]/page.tsx:8`（shipping intro） | `We ship directly from our brand partners in China to customers in the United States.` | `We ship directly from our brand partners to customers in the United States.` |
| `src/app/pages/[slug]/page.tsx:10`（shipping Delivery time） | `Tracking is provided as soon as your order leaves China.` | `Tracking is provided as soon as your order ships.` |
| `src/app/pages/[slug]/page.tsx:47`（about "How it ships"） | `Every order ships from China and typically arrives in 5–11 days.` | `Every order ships directly from our brand partners and typically arrives in 5–11 days.` |
| `src/app/checkout/page.tsx:21` | `and send tracking once it ships from China — typically within 5–11 days.` | `and send tracking once it ships — typically within 5–11 days.` |
| `public/llms.txt:24` | `Ships from China, 5-11 days.` | `Ships from our brand partners, 5-11 days.` |
| `src/app/page.tsx:44`（home） | `Free shipping over $50 · Ships from China, 5–11 days` | `Free shipping over $50 · Ships in 5–11 days` |

**验收：** 全站可见文案 `China` / `from China` 仅剩 "designed in China"（品牌产地）一处；其余 `China` / `ships from China` / `leaves China` 命中 0。附 grep 证据 + shipping/about/checkout/home 截图。

---

## 红线

- 不部署、不推 main、不提交 Search Console。
- 不改 30 天窗口、退款 5–10 个工作日、WhatsApp、表单、毛衣尺码。
- 不编造。地址、价格、政策只用已确认的事实。
- 不动 "Both brands are designed in China"（品牌产地，Jimmy 未要求改）。

## 验收（全部）

- 退货页 "Contact page" 为真链接（Task 1 证据）。
- 运费承担方一行在退货页；schema 含 postalAddress（Task 2）。
- 6 处 "ships from China" 已改，grep 0 命中（Task 3）。
- `pnpm build` 通过；截图（退货页、shipping 页、about 页、checkout、home）齐全。
- 未部署、未推 main。
