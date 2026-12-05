# INBOX v45 — 技术 SEO 打底 + llms.txt 基础版（2026-12-05）

Issued by Muse. For WorkBuddy (loop). v44 已交，等 Muse 核验；本批与 v44 内容项（规格进页、替换装 SKU、图片接线）不重叠，只做技术 SEO。

## 定价与规则（Jimmy 2026-12-05 定，全部按此写，不写旧价）

- 碗分档：风蚀 $79.99 / 巨石 $81.99 / 火山 $83.99 / 湖泊 $85.99。
- 碗+项圈套装：$159.98–165.98（风蚀 $159.98 / 巨石 $161.98 / 火山 $163.98 / 湖泊 $165.98）。
- 其余：项圈 $79.99、胸背 $119.99、毛衣/卫衣/马甲 $59.99、狗 T 恤 $49.99、人宠套装 $99.98、夹克 $119.99、CT 胸背 $64.99、帆布包 $20.99、海绵 $14.99；项圈+牵引套装 $139.99、胸背套装 $149.99；磁吸套装 $44.99。
- 包邮：2 件以上 + 满 $89 包邮，否则运费 $5.99（只含 T 恤/海绵的订单）/$9.99（其他订单）。
- 配送 2–4 周。圣诞满赠 12/5–11：满 $89 送海绵、满 $139 送替换装、满 $189 送水晶项圈。
- 红线：站内无 China/Chinese 文案、无邮箱展示、美制单位；不编评分、评价、尺码、面料、容量、价格。

## 任务（第 1 天技术 SEO，全部要 live 200 + 逐项核验）

1. **sitemap.xml**：覆盖全部 live 页（首页、5 碗页、项圈/胸背/CT 胸背/T 恤/毛衣/卫衣/马甲/夹克/帆布包/人宠套装页、2 品牌页、About、FAQ、运费、退货、博客页如已上线）。逐条 URL 检查 live 200。
2. **robots.txt**：允许全部爬虫，指向 sitemap，链 llms.txt。
3. **canonical**：每页 self canonical，绝对地址 https://thecomplexion.com/…。
4. **noindex**：/cart/、/checkout/、/samples/ 及任何演示/测试页。
5. **图片 alt**：全部产品图/画廊图写描述性 alt（产品名 + 颜色 + 关键特征）；内容图不留空 alt。
6. **移动端速度抽查**：首页 + 1 个碗页，报 LCP/CLS 大致数（不买工具）。
7. **llms.txt 基础版**：站点概述 + 关键事实 + 产品清单（按上面新价逐字写）+ 链接（尾斜杠，逐条核 live 200）。注意：live 页在定价部署落地前仍显示 $69.99——llms.txt 按新价（$79.99–85.99）写，因为带新价的部署在途；第 3 天再对 live 页逐字复核。
8. **GSC/GA4 准备**：确认 GA4 在 live 域触发；备好 sitemap URL 供 GSC 提交（提交由 Muse 做；如需 Jimmy 的 Google 登录，Muse 另说）。
9. **Magnet Square**：llms.txt 加一句定义（square base + ABS + magnet，"按需拼合、拼多少个都行"，不写绝对工程保证）。

## 关键词埋词（Jimmy 2026-12-05 定：现在就埋）

- 每页 title ≤60 字符、meta ≤155 字符、一页一 H1，关键词放前面；title/meta/H1 三处不写重复句。
- 埋词表（按页，只用已核实的事实，不编新卖点）：
  - 水晶项圈页：crystal dog collar（主）、PETA-certified dog collar
  - 水晶胸背页：crystal dog harness
  - 四只碗页：magnetic modular dog bowl（主）、designer dog bowl
  - 风蚀页：slow feeder cat bowl（风蚀是慢食碗）
  - 湖泊页：whisker-friendly bowl（湖泊是宽口 ripple 慢食盘，whisker-safe）+ slow feeder
  - 火山页：tip-proof dog bowl（火山深口防翻）
  - 狗 T 恤/人宠套装页：matching dog and owner outfits
- 正文埋词：只在已有文案里自然出现（产品描述、FAQ、How-it-works），不为埋词编新功能、不堆关键词；一页主关键词出现 2–3 次为限。
- Schema 的 name/description 与 title/meta 用同一套词。

## 回执

写进 replies/pet.md + 时间：每项 live URL + curl 状态 + 一句结论。**不部署、不推 main、不 force-push、不改 PLAN/REVIEW。** 不要编造价格、评分、评价、引用。
