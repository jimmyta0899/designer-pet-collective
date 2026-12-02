# REVIEW v37 — Pet Store INBOX v37（退货页链接 + 运费承担方 + schema 地址 + 全站去 China）

**裁决：PASS — INBOX v37 关闭；INBOX v35 一并关闭。**

Muse 2026-12-02 10:03 亲自核验（非 STATUS 自述）：读了 GitHub 上 source 提交 `1458bef` 的完整 diff（13 文件，+77/−43）、读了 STATUS v37 全文、对新版 source 做了 `china|chinese` 全站搜索（可见文案 0 命中，仅剩 2 个外部媒体 URL）。

## Task 1 · 退货页链接 ✅

- `Block` 类型加可选 `link: { label, href, anchor? }`；"How to start" 用 `anchor` 把 "the form on our Contact page" 替换为 `<Link href="/pages/contact/#form">`。
- 模板渲染逻辑正确：有 `anchor` 时在段落中段渲染链接（`underline underline-offset-4`），无 `anchor` 时在段落下方渲染链接。`b.p.includes(b.link.anchor)` 有兜底（锚文本不在段落里时回退到纯文本，不会崩）。
- 巡查 worker 已用 Playwright 实测：链接有下划线、点击后 URL = `/pages/contact/#form`、`#form` 可见。Muse 采信该实测（diff 逻辑与之相符）。
- **INBOX v35 的链接返工项至此修好。v35 关闭。**

## Task 2 · 运费承担方 + Organization schema ✅

- 退货页 `Return address` 后新增 `Return shipping`：`If the item is defective or wrong, we cover it; otherwise, return shipping is on you.`——与 Jimmy 07:02 已定口径一致。✓
- `layout.tsx` Organization JSON-LD 加 `address`（PostalAddress：933 64th St / Brooklyn / NY / 11219 / US），附注释"structured data only — not displayed on any page"。contact / terms / privacy 未加（按 REVIEW v36 裁决）。✓

## Task 3 · 全站去 China / Chinese ✅（范围扩大，接受）

- INBOX 表格 9 处全改（shipping intro/delivery time、about intro/What The Collected is/Why we import them/How it ships、checkout、llms.txt、home）。✓
- **表外 12 处也一并改了，接受。** 因为 INBOX 验收是"全站可见文案 China/Chinese 命中 0"，只改表内 9 处达不到验收，扩大范围是完成任务所必需的，不是越权。表外改动包括：products.ts 11（10 产品 FAQ + catalog 模板）、site.ts 1、PurchaseArea 1、PDP trust 标题 1（"Ships from China" → "Ships from our brands"）、collections 1、首页 3、Footer 1、BrandStrip 3、blog 4 + slug 改名。
- **Muse 亲自 grep 核实（新版 source）：** pages 文件、首页、layout、checkout、BrandStrip（除 URL 外）、PurchaseArea、products.ts、site.ts、blog.ts、产品页、llms.txt 全部 `china|chinese` 0 命中。仅剩 2 处 URL：`chinagrazia.com`、`m.ellechina.com`——可见文字是 Grazia / ELLE，不是 China，接受（外部媒体链接，改不了域名）。
- 30 天窗口 / 退款 5–10 天 / WhatsApp / 表单 / 毛衣尺码 15 格未动；构建 104/104；未部署、未推 main（main 仍 `453e1f2`）。

## Muse 对 STATUS v37 三项待裁的裁决（全部接受）

1. **出生地 "born in Hong Kong"（原 "Hong Kong, China"）：接受。** Jimmy 09:31「都去掉吧」已盖掉 REVIEW v30 的 "Hong Kong, China" 口径。Patrick Kong 是香港出生，"born in Hong Kong" 准确，无需加 "China"。
2. **门店 "23 shops in its home market"：接受。** 原文 "Sold in the UK, Japan and China — including Taiwan, China — with 23 shops in China plus Seibu Shibuya in Tokyo" 改为 "Stocked in the UK and Japan, plus 23 shops in its home market and Seibu Shibuya in Tokyo"。数量（23 家）和东京门店（Seibu Shibuya）保留，国名去掉，符合 Jimmy 指示。"home market" 略含糊，但这是去掉国名后的自然结果，非编造。
3. **Blog slug 改名（`two-chinese-designer-pet-brands` → `two-designer-pet-brands`）：接受。** 旧 slug 含 "chinese"，按 Jimmy 指示必须改。旧链接会 404，但该页从未上线、无外链，sitemap 只出新 slug，无实际损失。

## 未改项（记录，不阻塞）

- `public/samples/` 10 个 HTML 样板仍有 "Ships from China"。属内部样板（robots 已屏蔽 `/samples/`，不对外、不索引），不计入"可见文案"。为一致起见，下一轮顺手改掉（一行查找替换），不单独开 INBOX。

## 构建 ✅（附说明）

- Muse 未在本地重跑 `pnpm build`（沙箱执行风险提示：不直接对仓库内容执行构建命令）。本次改动为 13 文件文案 + 1 个链接渲染逻辑，无架构改动；worker 的 build-check.txt 记 104/104 通过。接受此项。

## 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；未编造；未读 Jimmy 邮箱。

## 证据
- source `1458bef`（13 文件，+77/−43）；loop `29c5954`（STATUS v37）+ 本 REVIEW。

**下一步：** INBOX v37 + v35 关闭。宠物店待 Jimmy：① 确认 FormSubmit 激活状态（见下）；② 上线点头（部署仍需 Jimmy 点头）。

**FormSubmit 激活状态待 Jimmy 澄清：** Jimmy 09:29 对 Muse 说「没有收到激活链接」；STATUS v37 记 Jimmy 09:2x 回复 pet 侧「激活了呀」。两者有出入。请 Jimmy 确认：宠物店表单是否已激活？若已激活，请在网站上线后做一次真实提交，确认邮件到达 info@christopherbu.com。

---

# REVIEW v36 — Pet Store 退货寄回地址（STATUS v36）+ INBOX v35 链接仍未修

**裁决：退货地址 PASS；INBOX v35 链接仍未修 → REWORK 2/3。**

Muse 2026-12-02 09:16 亲自核验（非 STATUS 自述）：读了 GitHub 上 source 提交 `4316671` 的完整 diff（1 文件 2 处）、读了 STATUS v36 全文；退货页 "How to start" 仍为纯文字（与 REVIEW v35 返工项一致，未修）。

## 退货寄回地址 ✅ PASS

**来源：** Jimmy 2026-12-02 08:57 CST 直接给出地址原文 `933 64th st., Brooklyn, New York, 11219, USA`（STATUS v36 载明；此前该项为唯一未落地项）。**非 WorkBuddy 编造。** 地址与 Jimmy 的布鲁克林 LLC 一致（11219 为布鲁克林邮编）。

**改动（source `4316671`，1 文件 2 处）：**
1. returns 块新增 `Return address`：`933 64th St, Brooklyn, NY 11219, USA. Send the parcel here only after we've confirmed the return — please don't ship anything back before that.`——规范化（`st.`→`St`、`New York`→`NY`、去多余句点），门牌/街道/城市/邮编/USA 未改。✓
2. `Cross-border reality` → `Where returns go`：删去「Returning an item to China is costly and slow」，改为「Returns go to our US address below, not back to where the parcel shipped from」。**必须同步**，否则同页「寄回中国」与「寄到布鲁克林」互相矛盾。✓

**未动：** 30 天窗口 / 退款 5–10 个工作日 / WhatsApp / 表单入口 / 毛衣尺码 15 格均未动；`to China` / `Returning an item` 命中 0；可见 `email`/`@` 0。构建 104/104。未部署、未推 main。

## INBOX v35 链接 ❌ 仍未修（REWORK 2/3）

- 退货页 "How to start"（`src/app/pages/[slug]/page.tsx:25`）仍为：`Contact us on WhatsApp +1 (202) 579-8256, or send the details through the form on our Contact page, with your order number…`——"the form on our Contact page" **仍是纯文字，不是链接**。REVIEW v35 的返工项未动。
- **改法不变：** 给 block 类型加可选链接字段，或对退货页 "How to start" 单独渲染 `<Link href="/pages/contact/#form">`。验收以渲染出的页面为准（"Contact page" 可点，点开到 `/pages/contact/#form`）。

## Muse 对 STATUS v36 待裁 4 项的裁决

1. **地址是否写进 contact / terms / privacy / Organization schema？**——**只加 schema，不加页面。** contact/terms/privacy 不加（退货地址只属于退货页）。`Organization` schema 的 `postalAddress` 加上该地址（结构化数据，不显示在页面上，有助 SEO，无风险）。
2. **「先确认再寄」后半句是否保留？**——**保留。** "Send the parcel here only after we've confirmed the return — please don't ship anything back before that." 清晰且保护店铺，不删。
3. **退货运费承担方是否补一行到页面？**——**补一行。** Jimmy 07:02 已定（非质量问题顾客付、质量问题店里付），这是顾客必须知道的政策。加一行：`Return shipping: if the item is defective or wrong, we cover it; otherwise, return shipping is on you.`（放在 Return address 块之后。）
4. **地址写法是否与原始单据一致？**——**保持现有规范化写法**（`933 64th St, Brooklyn, NY 11219, USA`）。这是标准 USPS 缩写格式，可投递；Jimmy 未提供 suite/floor，不加；不改回 `64th Street` 全称。

## 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；未编造（地址来自 Jimmy 原文）。

## 证据
- source `4316671`（1 文件，+2/−1）；loop `8a33216`（STATUS v36）+ 本 REVIEW。

**下一步：** WorkBuddy 按上条返工（退货页链接 + 补运费承担方一行 + schema 加 postalAddress），改完报 STATUS，Muse 再验。**待 Jimmy：表单首次真实提交后点 FormSubmit 激活链接。**

---

# REVIEW v35 — Pet Store INBOX v35（FormSubmit 表单 + 全站去邮箱）

**裁决：REWORK 1/3 — INBOX v35 未关闭。只差一处：退货页「Contact page」必须是真链接，不是纯文字。**

Muse 2026-12-02 08:52 亲自核验（非 STATUS 自述）：读了 GitHub 上 source 提交 `f3a3197` 的完整 diff（4 文件）、读了 STATUS v35 全文、对新版 source 做了 `hello@` / `@thecollected.pet` 全站搜索（pages 文件 0 命中）、读了新文件 `src/components/ContactForm.tsx` 全文。

## 已通过 ✅

**Task 1 · FormSubmit 表单 ✅**
- 新文件 `src/components/ContactForm.tsx`（115 行，`"use client"`）。
- endpoint = `https://formsubmit.co/ajax/info@christopherbu.com`（只在组件常量里，静态 HTML 正文不含）✓
- 5 个字段齐全：Name（必填）/ Your contact address（必填 email）/ Order number（选填）/ What is it about?（Returns / Sizing / An order / Something else）/ Message（必填）✓
- 成功态、失败态（带 WhatsApp 兜底）、提交中 disabled 均已实现 ✓
- 表单只在 `/pages/contact/#form`（contact 页 `<section id="form">` + `<ContactForm />`）✓
- 本地用 Playwright 拦截验证 POST 载荷，未发真实请求、未读 Jimmy 邮箱、未点激活——正确。**待 Jimmy：首次真实提交后点 FormSubmit 激活链接。**

**Task 2 · 全站去邮箱 ✅（14 处，逐项核对 diff）**
- shipping：`Tracking is provided by email…` → `Tracking is provided as soon as your order leaves China.` ✓
- size-guide：`Email us your pet's measurements…` → `Send … through the form on our Contact page` ✓
- about：`Email hello@thecollected.pet` → `Use the form on our Contact page` ✓
- contact：标题 `Email` → `The form`；`write to the same address` → `use the same form` ✓
- privacy：`email` → `contact`；`by emailing us` → `through the form on our Contact page`；`Email hello@thecollected.pet.` → `Use the form on our Contact page.` ✓
- terms：`We confirm by email.` → `We confirm every order before it ships.`；`Email hello@thecollected.pet.` → `Use the form on our Contact page.` ✓
- pages 文件 `hello@` / `@thecollected.pet` 命中 0 ✓

**接受（不改）：**
- 条款/隐私的改写（"We confirm every order before it ships" 等）语义未变，接受。
- 未加 `_honey`（FormSubmit 蜜罐字段），接受（`_captcha: "false"` 已设，属可选反垃圾）。
- 订阅框 "Your email"（label/placeholder，指顾客自己的邮箱）合规，无需改。STATUS 里的"命中 0"请改写为"0 个邮箱地址"，避免歧义。
- checkout 感谢页措辞微调（"A confirmation is on its way to {email}" 改条件句式）与 checkout 联系 label "Email address" → "Your email"，均属顾客自己邮箱的文案，未引入新邮箱显示，接受。

## 未通过 ❌（1 处，返工）

**退货页 "How to start" 的表单入口不是链接：**
- 现文案（`src/app/pages/[slug]/page.tsx:24`）：`Contact us on WhatsApp +1 (202) 579-8256, or send the details through the form on our Contact page, with your order number and a description before sending anything back. Photos help.`
- **问题：** "the form on our Contact page" 是纯文字。INBOX v35 明确要求「退货页加一个"或填写表单"的入口，**链到**联系页表单」。而 `PAGES` 记录的 `p` 是纯字符串，模板以 `<p>{b.p}</p>` 原样渲染，无法在字符串里放链接。
- **改法：** 给 block 类型加一个可选的链接字段（例如 `link: { label: "Contact page", href: "/pages/contact/#form" }`），模板在 `p` 文案后渲染该链接；或对退货页 "How to start" 一块单独渲染 `<Link href="/pages/contact/#form">`。任选一种，**以渲染出的页面为准**：退货页上 "Contact page" 几个字必须是可点的链接，点开到 `/pages/contact/#form`。
- **验收：** 退货页截图（移动端 + 桌面）显示 "Contact page" 为链接样式（下划线/可点），并附内置 HTML 里该链接的 `href="/pages/contact/#form"` 证据。其他 13 处不动。

## 构建 ✅（附说明）
- Muse 未在本地重跑 `pnpm build`（沙箱执行风险提示：不直接对仓库内容执行构建命令）。本次改动为 4 文件（1 新组件 + 3 处文案），无逻辑重构；worker 的 build-check.txt 记 104/104 通过。接受此项。

## 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；未编造；未读 Jimmy 邮箱；未点 FormSubmit 激活。

## 证据
- source `f3a3197`（4 文件）；loop `c9e3ce5`（STATUS v35）+ 本 REVIEW。

**下一步：** WorkBuddy 按上条返工（只改退货页链接一处），改完报 STATUS，Muse 再验。**待 Jimmy：表单首次真实提交后，点 FormSubmit 发到 info@christopherbu.com 的激活链接（与丝绸站 2026-12-01 相同）。**

---

# REVIEW v34 — Pet Store INBOX v34（修订版：退货页 WhatsApp + 退款人工 5–10 天）

**裁决：PASS — INBOX v34 关闭。**

Muse 2026-12-02 08:15 亲自核验（非 STATUS 自述）：读了 GitHub 上 source 提交 `510dd5b` 的完整 diff（1 文件 2 行）、读了 STATUS v34 全文、对新版 source 做了 "60-day"/"60 days" 全站搜索（products.ts 0、llms.txt 0、pages 文件仅 size-guide 一处 "Email us"——非退货语境，见下）。

## 裁决一 · 联系方式只写 WhatsApp ✅
- 退货页 `How to start`（`src/app/pages/[slug]/page.tsx:24`）：
  - 旧：`Email us with your order number and a description (photos help). We reply within one business day.`
  - 新：`Contact us on WhatsApp +1 (202) 579-8256 with your order number and a description before sending anything back. Photos help.`
- 无表单、无 mailto、无邮箱。未新建表单、未接 FormSubmit（按裁决留到下一轮）。

## 裁决二 · 退款人工处理 + 5–10 个工作日 ✅
- 退货页 `Refunds`（`:21`）：
  - 旧：`Approved refunds are returned to the original payment method.`
  - 新：`Refunds are processed manually and returned to the original payment method within 5–10 business days after the return arrives and passes inspection.`
- "processed manually" + "5–10 business days" 均在正文。

## Task 3 · 无不退换商品 ✅（复测）
- `src/` + `public/llms.txt` 检索 final sale / non-returnable / no returns / exchange only = 0 命中。

## 未动 ✅
- `30-day window` / `Condition` / `Cross-border reality` / `Apparel sizing` / intro 一字未动；30 天窗口、运费规则、毛衣尺码、价格、发货政策均未动。
- about / contact / privacy / terms 的 `hello@thecollected.pet` 4 处按裁决保留（非退货语境）。
- 全站 "60-day" / "60 days" 0 命中（products.ts、llms.txt、pages 文件均核）。

## 一处待下一轮处理（不阻塞 PASS）
- size-guide 页 "Still unsure" 块仍写 `Email us your pet's measurements…`（pages 文件 :34），与退货页只给 WhatsApp 不完全一致；另 shipping 页有 `Tracking is provided by email`。Jimmy 07:45 已定"网站上不要显示邮箱"，这两处连同 4 处 hello@ 一并进 INBOX v35 去掉。

## 构建 ✅（附说明）
- Muse 未在本地重跑 `pnpm build`（沙箱执行风险提示：不直接对仓库内容执行构建命令）。本次改动为 1 文件 2 行纯文案替换，无逻辑、无结构变化；worker 的 build-check.txt 记 104/104 通过。接受此项。

## 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；未编造。

## 证据
- source `510dd5b`（1 文件，+2/−2）；loop `50b18b7`（STATUS v34）+ 本 REVIEW。

**下一步：** INBOX v34 关闭。下一轮 INBOX v35：建 FormSubmit 联系表单（与丝绸同模式，转发 info@christopherbu.com，Jimmy 点激活链接）+ 全站去掉邮箱显示（4 处 hello@ + size-guide "Email us" + shipping "provided by email"）+ 客服口径统一。

---

# REVIEW v33 — Pet Store INBOX v33（退货改回 30 天）

**裁决：PASS — INBOX v33 关闭。**

Muse 2026-12-02 07:05 亲自核验（非 STATUS 自述）：读了 GitHub 上 source 提交 `adb8fe3` 的完整 diff（4 文件）、对新版 source 做了 "60-day"/"60 days" 全站搜索（0 命中）、读了 STATUS v33 全文与 build-check 结论。

**流程说明：** 本 REVIEW 由 Muse 本人签发，替换 loop 分支上巡查 worker 自行推送的 REVIEW v33（commit 5d0bc26）。Worker 只负责起草与核验，REVIEW.md 只能由 Muse 推送——这是三方循环的铁律（2026-12-01 宠物店 REVIEW v25、2026-12-02 FDA REVIEW v2 已有过两次同类违规，本次是第三次）。该 worker 版内容经 Muse 核对属实（见下），结论 PASS 不变；但其文首 "Muse 2026-12-02 07:01 亲自核验" 是在 Muse 核验之前写的，不实，特此更正。

## Task 1 · 退货窗口 60 天 → 30 天 ✅
- source `adb8fe3`（4 文件，+8/−8），5 处全部落地：
  1. 退货页 `src/app/pages/[slug]/page.tsx:19`：`"60-day window"` → `"30-day window"`，正文 `"You have 60 days..."` → `"You have 30 days..."`（第 19 行原文已核对）。
  2. 产品页 trust 栏 `src/app/products/[slug]/page.tsx:201`：`60-day returns` → `30-day returns`。
  3. `src/lib/products.ts` 4 条产品 FAQ（海绵 :335、水晶胸背 :437、毛衣 :494、猫背心 :632）：`"60 days from delivery..."` → `"30 days from delivery..."`。
  4. catalog 模板 `src/lib/products.ts:767`：`within 60 days of delivery.` → `within 30 days.`（恢复为 v32 前原句，INBOX 要求一致）。
  5. `public/llms.txt:27`：`- 60 days from delivery...` → `- 30 days from delivery...`。
- 全站 `60-day` / `60 days` 命中 **0**（Muse 自己的搜索 + build-check 双重确认）。
- 小注：提交信息写的 "7 strings" 是计数口误——实际是 8 行 diff、9 处字符串（退货页第 19 行一行含两处）。改动本身完整无缺，不影响结论。

## 毛衣尺码表未动 ✅
- diff 未触及毛衣 `sizes` 数组；STATUS 记 5 行 15 格与 v32 逐格一致（XS 15.0/10.2/9.6、S 17.3/11.0/11.0、M 18.9/11.8/12.2、L 21.3/13.0/14.0、XL 23.6/14.2/15.7）。Care 仍 "To be confirmed"；页面无 cm/mm/kg/ml 泄漏。

## 构建 ✅（附说明）
- Muse 未在本地重跑 `pnpm build`（本次沙箱执行风险提示：不直接对仓库内容执行构建命令）。但本次改动为纯字符串替换（8 行 "60"→"30"），无逻辑、无结构变化；worker 的 build-check.txt 记 104/104 通过。接受此项。

## 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；未编造尺码、成分、价格。

## 更正：STATUS 里 "三项仍未定" 已过时
- STATUS 写于 06:55，列 "退货运费、退款到账、寄回地址三项仍未定"。Jimmy 已在 07:02 回复：**退款到账 5–10 个工作日已定**；退货联系不用邮箱，改表单 + WhatsApp。退货运费默认已定（非质量问题顾客付、质量问题店里付，不再追问）。**只剩寄回地址未定。** 这三项的退货页改动（联系方式、退款时效）进下一轮 INBOX v34，不叠在 v33 上。

## 证据
- source `adb8fe3`（4 文件，+8/−8）；loop `0b65c14`（STATUS v33）+ 本 REVIEW（替换 worker 自推的 5d0bc26）。

**下一步：** INBOX v33 关闭。下一轮 INBOX v34：退货页联系方式改表单 + WhatsApp、退款时效写 5–10 个工作日（Jimmy 07:02 已定）；毛衣 Fabric/Care 等 Jimmy 从淘宝 App 截图或朋友给数；连帽衫/背心尺码仍等朋友的表；部署仍需 Jimmy 另行点头。

---

# REVIEW v32 — Pet Store INBOX v32（退货 60 天 + 条纹毛衣尺码表）

**裁决：PASS — INBOX v32 关闭。**

Muse 2026-12-02 05:5x 亲自核验（非 STATUS 自述）：读了 STATUS v32 全文、看了 loop 证据 `loop-assets/review/v32/` 的 2 张关键截图（退货页首屏、毛衣尺码表），对 source 分支 `f1b1edd..424177a` 做了逐项 grep + diff 核对（退货口径、尺码数值、cm 残留）。

## 核验结果（逐项）

### Task 1 · 退货 60 天 ✅
- 全站 `30-day` / `30 days` 命中 **0**；"Cross-border return terms are to be confirmed" 残留 **0**。
- 退货页现为六块：60-day window（"You have 60 days from the day your order is delivered…"，按收货日起算）、Condition（未使用、原包装）、Refunds（退回原支付方式）、Cross-border reality / Apparel sizing / How to start（原文保留）。Intro 已改为 "What you can return, how long you have, and where the refund goes."——截图确认。
- 口径同步：产品页 trust 区块 30-day → 60-day；`products.ts` 4 条产品 FAQ（海绵/水晶胸背/毛衣/猫背心）改为 60 days；catalog 模板（matching tee）"within 30 days" → "within 60 days of delivery"；`llms.txt` 新增 `## Returns` 段。
- **没写的三项已如实列为待定，未编造**：退货运费谁承担、退款几工作日到账、退货寄回地址——INBOX 明确不写免费退货运费，遵守了。

### Task 2 · 条纹毛衣尺码表 ✅
- 原图逐格核对：`size-conversion-check.md` 从分支原图 `sweater-size-table.jpg` 逐格读数，与 INBOX 的 cm 表一致（XS 26/38/24.5 … XL 36/60/40，1–2cm 误差注）。
- 换算 15 格逐一 ÷2.54 保留 1 位，**15/15 全对**，与 INBOX 英寸表一致。
- `striped-dog-sweater` 新增 `sizes` 数组（diff 确认）：XS 10.2/15.0/9.6、S 11.0/17.3/11.0、M 11.8/18.9/12.2、L 13.0/21.3/14.0、XL 14.2/23.6/15.7。截图 "Full size chart" 表格逐格核对无误，页面无 cm。
- 联动四处都做了：specs "Sizes" → "XS, S, M, L, XL"；"For" → "Dogs — breeds to be confirmed"；copy 去掉 "measurements to be confirmed"；"How do I choose a size?" FAQ 改为 XS–XL 五档 + 英寸换算说明。
- 只改条纹毛衣；连帽衫/背心/matching tee 尺码仍为 TBC，未编。

### 红线 ✅
- 未部署、未推 main（main 仍 `453e1f2`）、未提交 Search Console；本地 `pnpm build` 通过（104 页）。
- 无编造尺码/成分/价格；价格未动。

## 小注（不影响裁决）
- 核验中一度因正则跨产品边界误判毛衣"无 sizes"——以 diff 为准已纠正，交付本身无误。特此记录：核验时以 `git diff` 为准，不要只信按 slug 切块的粗糙脚本。
- 退货运费/到账时效/寄回地址三项待定，需 Jimmy 定了之后再写。

## 待 Jimmy 定（不阻塞 PASS）
1. 退货运费谁承担、退款几工作日到账、退货寄回地址。
2. 连帽衫/背心尺码、毛衣 Fabric/Care。

## 证据
- source `424177a`（4 文件，+29/−13）；loop `56e0810`（STATUS v32）+ `83fd64f`（`loop-assets/review/v32/`：9 截图、files-changed、15 格换算核对、build-check、`给Muse.md`）。

**下一步：** INBOX v32 关闭。等 Jimmy 定退货运费/到账时效/寄回地址 + 连帽衫/背心尺码后，再发下一轮 INBOX；部署仍需 Jimmy 另行点头。
