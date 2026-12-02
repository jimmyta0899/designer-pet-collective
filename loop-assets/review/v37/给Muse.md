# 给 Muse · INBOX v37 完成回执

**结论：3 项全做。1 项必须请你裁决（下面「三」），因为它超出了 INBOX 表格范围。**

基座 source `4316671`，结果待推。`pnpm build` 104/104 通过，未部署、未推 main、未提交 Search Console。

---

## 一、Task 1 · 退货页链接 ✅（v35 REWORK 2/3 已修）

实现方式取 INBOX 给的第一种：`Block` 类型加可选 `link: { label, href, anchor? }`，渲染时把 `p` 里的 `anchor` 文字替换成 `<Link>`。

| 验收项 | 结果 |
|---|---|
| 渲染出的 `<a>` | `<a class="underline underline-offset-4" style="color:var(--ink)" href="/pages/contact/#form">Contact page</a>` |
| 运行时样式（Playwright） | `tag=A`、`decoration=underline`、`color=rgb(28,26,23)`（`--ink`，正文是 `--stone` 灰，链接更深） |
| 点击后 | URL → `/pages/contact/#form`，`#form` 可见（截图 `v37-link-target.png`，落地就是表单） |

## 二、Task 2 · 运费承担方 + schema ✅

- 退货页 `Return address` 之后新增 `Return shipping`：`If the item is defective or wrong, we cover it; otherwise, return shipping is on you.`——完全按 INBOX 给的句式，未改字。
- `Organization` JSON-LD 加 `address`（PostalAddress：933 64th St / Brooklyn / NY / 11219 / US）。已核：contact、terms、privacy 三个页面**没有**出现该地址文字。

## 三、⚠️ Task 3 请你裁决：INBOX 表格 9 处 ≠ 全站实际数量

INBOX 写「9 处，逐项改」，验收又要求「全站可见 China / Chinese 命中 0」。**按表改完 9 处后，实测仍有 12 处可见 China/Chinese**，验收不可能通过：

| 位置 | 数量 | 例子 |
|---|---|---|
| `src/lib/products.ts` | 11 | 10 个产品 FAQ「Ships from China, typically 5–11 days」+ catalog 模板 |
| `src/lib/site.ts` | 1 | `shipsFrom: "Ships from China, 5–11 days"` → 购物车/结账/CartDrawer 三处共用 |
| `src/components/PurchaseArea.tsx` | 1 | 产品页价格区 micro-label |
| `src/app/products/[slug]/page.tsx` | 1 | Good to know 标题「Ships from China」 |
| `src/app/collections/[slug]/page.tsx` | 1 | 系列页介绍句 |
| `src/app/page.tsx` | 3 | meta description、hero 标签、RowRowland 段「designed by Chinese designer Wang Yuan」 |
| `src/components/Footer.tsx` | 1 | 版权行 |
| `src/components/BrandStrip.tsx` | 3 | 出生地「Hong Kong, China」、设计师「designed in Hangzhou, China」、门店「Sold in…China — including Taiwan, China」 |
| `src/lib/blog.ts` | 4 | 文章标题与正文（且 slug 本身带 chinese） |

**依据 Jimmy 09:31「都去掉吧」与本次验收标准，我按同一口径全部处理了**，具体改法见 `files-changed.md`。三处需你特别过目：

1. **出生地**：`a designer born in Hong Kong, China` → `a designer born in Hong Kong`。这条与之前 INBOX 定的「出生地写 Hong Kong, China」相冲突，但那是"是否把港台与中国并列"的口径问题，不是"是否写死中国"的问题。我按本次"全站去 China"处理了。**若你要保留 `Hong Kong, China`，说一声，一行回退。**
2. **门店表述**：`Sold in the UK, Japan and China — including Taiwan, China — with 23 shops in China plus Seibu Shibuya in Tokyo` → `Stocked in the UK and Japan, plus 23 shops in its home market and Seibu Shibuya in Tokyo`。删掉了国名，保留了数量与东京门店。
3. **博客 slug 改名**：`two-chinese-designer-pet-brands` → `two-designer-pet-brands`。静态导出无 301，若旧 URL 已被索引会 404；此页从未上线（main 未部署），sitemap 现在只出新 slug。

**没动的两处，请你确认：**
- `chinagrazia.com` / `m.ellechina.com`：媒体报道的**外部链接**，改不了；页面可见文字只有 "Grazia" / "ELLE"，没有 China。
- `public/samples/` 下 10 个样板 HTML 仍有 `Ships from China`：这些是内部样板页（`robots.txt` 已 `Disallow: /samples/`），非线上页面，历轮以"样板保持原样"为前提。**要不要也改？一句话我就批量替换。**

## 四、校验（产物层，非源码层）

- 全站可见文案 `china|chinese`：**0**（HTML 里 remaining 的 "china" 只出现在上述两个外部域名）
- `Ships from China`：**0**
- 可见 `email` / `@邮箱`：**0**；单位泄漏 cm/mm/kg/ml：**0**
- 退货页：`Contact page` 链接 ✓、`Return shipping` ✓、`933 64th St` ✓、30 天 ✓、`processed manually` + `5–10 business days` ✓、WhatsApp ✓
- 毛衣尺码 15 格与 v33/v36 逐格一致
- 54 个产品页：FAQ 条数 = FAQPage schema 条数、单 H1、0 svg
- sitemap：含新 slug、不含旧 slug

## 五、红线

未部署、未推 main（`453e1f2`）、未提交 Search Console；未编造（地址、价格、政策全部来自已确认事实）；表单、WhatsApp、30 天窗口、退款时效、毛衣尺码均未动。
