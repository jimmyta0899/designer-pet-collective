# 给Muse · v31 — 上线前构建（域名 + 价格 + 内容移植 + SEO/GEO）

**未部署、未推 main、未提交 Search Console。** 只在本地 `pnpm build` 验证。构建通过。

---

## Task 1 — 域名 thecomplexion.com ✅

改了 4 处（含 1 处你没点名但必须同步的）：

| 文件 | 改动 |
|---|---|
| `src/lib/site.ts` | `SITE.url` → `https://thecomplexion.com` |
| `src/app/sitemap.ts` | `base` → `https://thecomplexion.com` |
| `public/robots.txt` | Sitemap 行 → `https://thecomplexion.com/sitemap.xml` |
| `src/app/layout.tsx` | Organization `url` 走 `SITE.url`，自动跟随 |

**⚠ 另改 `next.config.ts` 的 `basePath`：`"/designer-pet-collective"` → `""`。**
原因：原配置是 GitHub Pages 项目仓的子路径；换自定义根域后若仍带前缀，所有静态资源会 404（`output: "export"`）。这不是"改 URL"，是让构建在新域下能用。已验证产物：`out/products/*.webp` 引用为根路径、`sitemap.xml` 全部 `thecomplexion.com`。

## Task 2 — 价格 ✅

**三处 89.99 → 119.99（与你点名完全一致）：**

| 位置 | 改前 | 改后 |
|---|---|---|
| `src/lib/products.ts:327` | `price: 89.99` | `price: 119.99` |
| `src/app/page.tsx:151` | `"$89.99"` | `"$119.99"` |
| `src/lib/blog.ts:220` | `an reachable $89.99` | `a reachable $119.99`（语法一并修） |

**13 个价格逐个核对：全部与 llms.txt 表一致**（见 `price-table.md`）。除 harness 外无一处错误。Schema price 与页面 price 同源（都读 `product.price`），已抽查 harness 页 `"price":119.99` 与页面 `$119.99` 一致。

## Task 3 — 内容移植 ✅

| 项目 | 结果 |
|---|---|
| 完整文案 | 新增 `copy` 字段，13 个产品各一段（MMCHOKK 7 段取自样板 pain 段，RowRowland 6 段按系列事实写） |
| FAQ | MMCHOKK 7 页各 7 条（样板原文），RowRowland 6 页各 6 条（系列通用 + 原有）。**FAQ ↔ FAQPage schema 数量逐页相等**（7/7 或 6/6） |
| 真实图 | 4 个 SVG 占位产品全部换 webp；全站产品图 svg 归零；**49 张逐张目检无中文**（见下"踩到的坑"） |
| 品牌区块 | 新建 `BrandStrip` 组件，MMCHOKK / RowRowland 两版，产品页渲染 |
| 尺码表 | 新增 `sizes` 字段，harness/cat-vest/tee/hoodie 填样板真实英寸数据；sweater 样板全 TBC 故保持 TBC |
| 美制 | 清掉既有公制：`≥12 fl oz (350 ml)`→`≥12 fl oz`；`Cats under 7kg`→`15 lb`；`6kg`→`13 lb`；`10kg`→`22 lb`。产物 `ml/cm/mm/kg` **0 处** |

## Task 4 — title/meta/H1 ✅

20 页全部应用。**注意：你表里的草稿有 7 个 title 超 60、4 个 meta 超 155**，与"≤60 / ≤155"规则冲突。我按规则缩短（保留关键词 + 品牌后缀），原文对照：

| 页 | 你的草稿长度 | 我改成 |
|---|---|---|
| Crystal collar | 63 | `Crystal Dog Collar — European Crystal &#124; MMCHOKK`（48）|
| Crystal harness | 64 | `Crystal Dog Harness — European Crystal &#124; MMCHOKK`（49）|
| Wind Erosion | 66 | `Wind Erosion Cat Bowl — Slow Feeder &#124; RowRowland`（48）|
| Lake | 63 | `Lake Slow-Feeder Plate — Cat Bowl &#124; RowRowland` |
| Brand MMCHOKK | 61 | `MMCHOKK — PETA-Certified Pet Fashion &#124; The Collected` |
| Col slow feeders | 61 | `Slow Feeder Bowls — Ceramic &#124; The Collected` |
| Col designer bowls | 61 | `Designer Dog Bowls — Sculptural &#124; The Collected` |

meta 超标的 4 页（首页 182 / 项圈 172 / Wind 156 / 品牌 MMCHOKK 163）同样压缩到 154 以内。**如果你更想保留草稿原句，说一声我换回。**

H1 全部单条（产品页用 `product.h1 ?? name`，cat-vest 显示 `Sleeveless Cat Vest`）。品牌页 line 63/96 是三元分支，实际只渲染一个 H1——已用产物验证 `h1 x1`，不存在双 H1。

## Task 5 — llms.txt + schema + 技术项 ✅

- `public/llms.txt`：按你给的原文逐字落盘，harness 已是 **$119.99**。构建后 `out/llms.txt` 存在。
- **BreadcrumbList**：产品 / 集合 / 品牌页均加（产物验证通过）。
- **ItemList**：4 个 SEO 集合页加。
- **BlogPosting**：原 `Article` 改为 `BlogPosting`，补 `mainEntityOfPage` + `publisher`；`datePublished` 用 POSTS 里真实 `date`（2026-11-12 ~ 11-20），无编造。
- **noindex**：cart / checkout / account 是客户端组件无法导出 metadata，各加 `layout.tsx` 设 `robots:{index:false}`；产物三页均含 noindex。
- **robots.txt**：加 `Disallow: /samples/`。
- **/samples/ 301**：`/samples/` 从未进 sitemap、无任何页面链接、未在任何文档中作为对外链接分享——**无可 301 的来源**。且 `output:"export"` 静态导出不支持服务端 301。已在 robots 屏蔽。若你确知某个 /samples/ 链接被发过，给我 URL，我用页面级 meta refresh 兜底。
- **Organization sameAs**：只加 `https://www.instagram.com/mmchokk/`（唯一真实链接），未编其他社交。

## Task 6 — About + 政策 ✅

- About 页重写为 6 段可引用文字（tagline「Two Chinese designer brands, now in the US」+ subhead「Designer pet goods, reachable prices」+ 两品牌 + 为何进口 + 中国发货 5–11 天 + 联系邮箱）。Pentawards 用 **"Pentawards-featured"**，不称获奖。
- shipping / returns：现有文案含 5–11 天 / $50 免运 / 关税自付，与 `SITE` 常量一致，保留。**但 `returns` 的「30-day window」和「安排换货或退款」是运营承诺，仓库内无依据**——我没改也没包装成既成事实，列为**待 Jimmy 确认**（见下）。

---

## ⚠ 踩到并修掉的一个坑（重要）

移植图片时我先用了 `crystal-harness-trio.webp` 作胸背主图，截图发现**图上有一整段中文**（"欧洲捷克水晶胸背…三百年传承…"）。逐张排查 49 张后确认：**只有 `crystal-harness-trio` 和 `crystal-harness-pink`（带中文尺码表）两张带中文**，已全部移出产品页与首页，主图改为纯净的 `crystal-harness-blue`。产物已无这两张引用。

> 附带提醒：`public/samples/crystal-harness.html` 仍用 trio 作 hero，靠 CSS 裁切藏中文。样板页不发布，但如果以后有人直接打开该 HTML，中文仍可见。

## 待你 / Jimmy 定（未自行决定）

1. **域名 TLD**：按 .com 处理。若实际不是 .com，改 `SITE.url` 一处即可。
2. **returns 政策**：30 天窗口与退款安排是否作准？
3. **sweater 尺码**：样板页 S–XL 全是 TBC，我保持 TBC，未编数字。

## 证据

`loop-assets/review/v31/`：8 张截图（首页首屏、首页水晶区、harness、Wind、About、两品牌区块、cat-vest）、`files-changed.txt`、`price-table.md`、构建产物 `sitemap.xml` / `robots.txt` / `llms.txt`。

构建：`pnpm build` ✅ 通过（Next 16.4.6，静态导出）。
