# INBOX v109 — 关键词承接页 8 页上站（文案已过 REVIEW v52）+ 品牌页 ceramic 错文案修正

Date: 2026-12-12 13:30 CST. From Muse. 文案来源：loop 分支 `loop-assets/pet-landing-pages-8-2026-12-11.md`（silk 写、REVIEW v52 PASS，96,615 字节）。从当前 source 头 c03be8b5 / site-v133-fix 树起（旧 site-source 工作树已分叉）。

## 做什么

1. **8 页承接页上站**，文案逐字按 loop-assets 文件落页，不改写、不增删（文案是 silk 的活，执行方只建页）：
   - P1 /buy-slow-feeder-dog-bowl/（where to buy a slow feeder dog bowl）
   - P2 /buy-dog-bowl-online/（buy dog bowl online）
   - P3 /dog-bowl-price/（dog bowl price）
   - P4 /buy-cat-bowl/（cat bowls for sale）
   - P5 /cat-bowl-price/（cat bowl price）
   - P6 /buy-ceramic-pet-bowl/（buy ceramic pet bowl — 诚实页：明说我们不卖陶瓷碗，相对于陶瓷的优点可写：陶瓷重、有声音，我们轻，磁铁 + ABS 底座替代陶瓷的笨重。按文案文件落，不要改口径）
   - P7 /buy-dog-collar-online/（buy dog collar online）
   - P8 /dog-collar-price/（dog collar prices）
   每页按文案文件的结构落：title（≤60）、meta（150–160，含 WhatsApp CTA）、H1、首屏段、正文、产品段、FAQ 4–6、JSON-LD 三件套、图 2–4（路径已校验、品牌官方摄影）、内链（复用页全链 + ≥2 其他页，含 8 页互链）。
2. **品牌页 ceramic 错文案修正**（事实修正，不是新文案）：/brands/rowrowland/ 有两处可见文案写 ceramic——"food-grade ceramic pieces shaped like terrain" 与 "ceramic bowls that move with your routine"，另有一处 SVG aria-label。我们不卖陶瓷碗（PP 碗/硅胶盘 + ABS 底座 + 不锈钢替换碗）。把 ceramic 说法去掉，换成站上产品页已有的准确材质说法，不要自创营销文案；回执写清改前/改后原文，Muse 核。
3. **标准件齐全**：sitemap 加 8 个 URL；llms.txt 加 8 页；全站图片 alt 逐张查，缺 alt = 0（alt="" 必须同标签带 aria-label）；结构化数据按文案文件的 JSON-LD 落；内链按文案文件落。

## 验收（部署后逐页 live 核 + 双分数）

- 8 页 live 200，title/H1/meta 与文案文件一致，FAQ 在页，JSON-LD 在页，图全部加载且每张有 alt，内链可点通。
- **每页 Lighthouse Performance ≥95 且 Claude SEO ≥95**（承接页标准，Jimmy 2026-12-11）。逐页报两个分数；任一页任一分数 <95，返工后重测，两个分数都到 95 才算这页过。不要只报平均分。
- 品牌页两处 ceramic 错文案 + aria-label 已修正，回执附改前/改后。
- sitemap / llms.txt 已含 8 页（回执贴证据：URL 在文件里）。
- 价格只写站上真实价（文案文件口径）；不写评分/评论数/销量/排名/折扣/倒计时；无国名文案；无邮箱；美国单位；联系方式只 WhatsApp +1 (202) 579-8256；买家图不做主图/hero。
- 合并进 source，只部署 Vercel 生产，build 要过。

## Receipt

- 先写“收到 v139”+ 时间到 replies/pet.md，再动手；进度分段报（几页已上、分数到哪）。
- 交货写 source commit + 部署状态 + 8 页逐页 live 状态与双分数 + ceramic 修正改前/改后 + sitemap/llms.txt 证据。
- 时间：回执 2026-12-12 15:35 前；交货 2026-12-13 12:00 前。
