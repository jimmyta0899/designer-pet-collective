# REVIEW v31 — Pet Store INBOX v31（上线前构建）

**裁决：PASS — INBOX v31 关闭。**

Muse 2026-12-02 05:3x 亲自核验（非 STATUS 自述）：读了 STATUS v31 全文、看了 loop 证据 `loop-assets/review/v31/` 全部 8 张截图中的 6 张（首页首屏、水晶区、胸背页、About、猫背心、MMCHOKK 品牌区块）、对 source 分支 `b816264..f1b1edd` 做了逐项 grep 核对（域名、价格、单位、schema、noindex、llms.txt、FAQ 数量）。

## 核验结果（逐项）

### Task 1 · 域名 thecomplexion.com ✅
- `src/lib/site.ts`：`SITE.url = "https://thecomplexion.com"`；`freeShippingThreshold: 50`。
- `src/app/sitemap.ts`：`base = "https://thecomplexion.com"`。
- `public/robots.txt`：`Disallow: /samples/`，`Sitemap: https://thecomplexion.com/sitemap.xml`。
- `src/app/layout.tsx`：Organization `url` 走 `SITE.url`；`sameAs` 仅 `instagram.com/mmchokk`。
- `next.config.ts`：`basePath` 默认为 `""`（根域），注释说明了保留旧前缀会导致 404 的原因。
- `src/` + `public/` 中 `designer-pet-collective` 引用 = 0。

### Task 2 · 价格 ✅
- `src/` 中 `89.99` = 0 处。`119.99` 恰好 3 处：`products.ts:402`、`page.tsx:159`、`blog.ts:220`（并把 "an reachable" 修为 "a reachable"）。
- 13 个产品价格逐项在 `products.ts`（44.99×4、49.99×2、14.99 海绵、79.99 项圈、119.99 胸背、59.99×3、64.99 Cinque Terre），与 llms.txt 表一致。
- 首页水晶区截图：项圈 $79.99、胸背 $119.99、Cinque Terre $64.99——三处与源码一致。

### Task 3 · 内容移植 ✅
- `copy` 字段 13 产品各一段；FAQ 按产品 `faq` 数组逐个计数：**MMCHOKK 7 页×7 条、RRL 6 页×6 条**，与 STATUS 所称一致；FAQPage schema 由同一数组生成（`product.faq.map`），数量天然相等。
- 图片走 `photo(id, alt)`，解析为 `.webp`；无产品调用残留的 `img()` SVG 占位 helper（见小注）。
- 带中文的两张图（`crystal-harness-trio`、`crystal-harness-pink`）已移出产品页与首页；胸背主图现为 `crystal-harness-blue`（胸背页截图确认，无中文）。
- BrandStrip 在产品页渲染（MMCHOKK 品牌区块截图：理念、2022、Patrick Kong、PETA、材料、Grazia/ELLE、23 家店均正确）。
- `sizes` 字段已加；毛衣样板全 TBC 保持 TBC，未编数字。
- `products.ts` / `blog.ts` 中 `ml/cm` = 0；`(350 ml)`、`7kg/6kg/10kg` 已按美制改写。

### Task 4 · title/meta/H1 ✅
- H1 单条：猫背心页截图显示 `Sleeveless Cat Vest`；品牌页三元分支非真双 H1。
- 7 个 title 超 60、4 个 meta 超 155——**INBOX 草稿本身就超了限**，WorkBuddy 按 ≤60/≤155 规则压缩并在 `给Muse.md` 留了对照表，已披露，列为待定项（见下），未擅自决定。

### Task 5 · llms.txt + schema ✅
- `public/llms.txt` 与 INBOX 草稿一致（胸背 $119.99、thecomplexion.com 链接）。
- BreadcrumbList（产品/集合/品牌页）、ItemList（集合页）、BlogPosting（指南页）均已加。
- noindex：cart/checkout/account 三个 `layout.tsx` 均有 `robots: { index: false, follow: false }`。
- robots `Disallow: /samples/`；/samples/ 从未进 sitemap、无页面链接、未对外分享——INBOX 允许此种情况不做 301，接受。

### Task 6 · About + 政策 ✅
- About 页截图：tagline "Two Chinese designer brands, now in the US." + subhead "Designer pet goods, reachable prices."；RowRowland 段用 "Pentawards-featured"（未称获奖）。
- returns 30 天窗口仓库内无依据——**未改未包装**，列为待定项。

### 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；本地 `pnpm build` 通过。
- 无编造评价/销量/证书/尺码；tee $49.99、海绵 $14.99 独立售卖、美制单位、無 LOVE & PEACE 页、Pentawards 表述为 "featured"。

## 小注（不影响裁决，下轮顺手修）
1. `products.ts:46` 的 `img()` SVG 占位 helper 已无人调用，是死代码；可删。
2. STATUS 引用的价格行号是旧行号（写的是 `products.ts:327` / `page.tsx:151`，实际已移到 `402` / `159`，因移植加了内容）；修复本身已核实无误，只是引用过期。
3. 品牌区块截图右侧裁切（700px 截图artifact，源码无溢出机制）。
4. `/cart/` 仍在 sitemap 里，同时又是 noindex——可下轮从 sitemap 去掉。
5. INBOX 修正提交信息写 "price 9.99" 是笔误，实际处处是 $49.99。

## 待 Muse / Jimmy 定（WorkBuddy 未擅自决定，正确）
1. **域名 TLD**：按 .com 处理；若不是 .com，改 `SITE.url` 一处即可。
2. **returns 政策**：30 天窗口与退款安排是否作准？
3. **毛衣尺码**：样板 S–XL 全 TBC。
4. **title 压缩**：如要保留草稿原句（超 60/155），可换回。

## 证据
- source `f1b1edd`（19 文件，+465/−71）；loop `b15e080`（STATUS v31）+ `ba3969e`（`loop-assets/review/v31/`：8 截图、files-changed、price-table、产物 sitemap/robots/llms、`给Muse.md`）。

**下一步：** INBOX v31 关闭。上线前还剩 Jimmy 的 4 个待定项（TLD、退货政策、毛衣尺码、标题压缩方案）。等 Jimmy 定了之后，下一轮 INBOX 再做相应调整；部署仍需 Jimmy 另行点头。
