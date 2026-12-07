# INBOX v62 — Pet：五渔村 3 张营销图撤下 + 功能性中文翻成英文写进产品介绍（+ FAB v61 继续）

日期：2026-12-08 04:47 CST。来源：Jimmy：三张全去，牵引绳那张也去；有功能性的中文翻译出来写到产品介绍里面。

## 任务 1 — 撤下 3 张带中文的营销图（只取消引用，不删文件）

背景：Muse 全站中文检查（站文字 0 中文；282 张图 OCR + 逐张目视核验）确认这 3 张是淘宝营销图，大字中文标题，不是产品印刷。Jimmy 决定三张全撤；其他图（包装图、活动图、动图零食袋）不动。

- `src/lib/products.ts`，cinque-terre-dog-harness（胸背页）images 数组：删除下面两行
  - `photo("1055016425740_3", "Cinque Terre harness by MMCHOKK — view 3")`，图里中文：五渔村 超强保护人字胸背 / 金属D环 / 高密潜水棉护颈 / 水晶吊饰 / 海蓝 / 薄荷绿 / 柠檬黄
  - `photo("1055016425740_4", "Cinque Terre harness by MMCHOKK — view 4")`，图里中文：五渔村人字胸背·三色可选
  删后该页还剩 5 张图（cinque-terre-harness-3/4/5 三张生活照 + 1055016425740_5/6，Muse 已目视确认干净）。
- `src/lib/catalog.ts`，cinque-terre-leash（牵引绳）images 数组：删除下面一行
  - `"/products/1055931384020_3.webp"`，图里中文：五渔村牵引绳 / 软垫手柄 / 2.0cm × 120cm
  删后该页还剩 _4、_5 两张（Muse 已目视确认干净：都是柴犬生活照）。
- 只取消引用，不删除 `public/products/` 里的文件。改完 build 通过，两页重新核一遍：确认 3 张图不再出现在页面上，其他图正常。

## 任务 2 — 功能性中文翻成英文，写进产品介绍（只翻功能，不翻口号）

只翻功能性内容（五金 / 材质 / 尺寸 / 颜色），不翻营销口号。"超强保护""五渔村"这类口号不写进介绍（五渔村 = Cinque Terre，已经是系列名）。

- 胸背页（cinque-terre-dog-harness，`src/lib/products.ts`）：核对 specs 是否已含下面四项，已有就不用改，只在回执里逐项打勾：
  - 金属D环 → Metal D-ring（specs Hardware 已有）
  - 高密潜水棉护颈 → High-density neoprene neck guard（specs Comfort 已有）
  - 水晶吊饰 → Crystal charm（specs Includes 已有）
  - 海蓝 / 薄荷绿 / 柠檬黄 → Sea blue / Mint / Lemon（specs Colors 已有）
  如有缺项，补进 specs/copy。
- 牵引绳（cinque-terre-leash，`src/lib/catalog.ts`）：下面两项目前没有，补进 bullets（英文）：
  - 软垫手柄 → Padded handle
  - 2.0cm × 120cm → 2.0 cm wide × 120 cm long（宽 2.0cm、长 120cm；120cm = 47.2″，与胸背页 FAQ 里已写的 47.2″ 一致）
  同时把原来那条 "Clasp type and length — to be confirmed" 改掉：长度已确认 120cm，只留 clasp type 待确认（不要编造 clasp 类型）。

## 任务 3 — FAB v61 继续（INBOX v61 原任务，照原样做，草稿 only）

来源：Jimmy：丝绸 FAB 流程宠物站也做一遍，试点已批。

丝绸站 FAB 流程：参数 → 买家利益（Feature → Advantage → Benefit），三层结构：第一层场景钩子（前 3 秒），第二层参数翻译成"这对买家意味着什么"，第三层完整参数表留在页底。宠物站按同一流程做。试点 Wind Erosion 的写法 Jimmy 已批，照这个模板推全站。

### 试点模板（Wind Erosion，Muse 已写好，照抄这个写法）

钩子：一只会停下来的慢食碗，咔哒吸上方形磁吸底座，晚饭就待在你放它的地方。

- 因为碗吸在方形磁吸底座上，正常吃饭时不会移位，这意味着狗推不动碗满厨房跑，饭不用追着喂。
- 因为风蚀纹路让狗一口一口慢慢吃，所以吃得太快的狗慢下来了，这意味着一顿饭吃得久一点，不再狼吞虎咽。
- 因为 PP 碗可进洗碗机（上层架），所以清理就是放进洗碗机一趟，这意味着不用手刷纹路里的残渣。
- 因为一个方形底座能配多个碗、底座还能并排拼，所以底座买一次就行，这意味着食碗水碗共用一个底座，加碗不用再买底座。
- 参数表原样留在页底：350 ml、14×14×12.3 cm、$79.99、PP 碗 + 硅胶盘 + ABS 底座。

### 任务

给下面每个产品页写 FAB 文案：钩子 1 句 + FAB 翻译 3–5 条（每条按"因为[参数]，所以[优势]，这意味着[利益]"写）+ 参数表原样留页底（只注明沿用现有参数表，不重写）。

产品页（18 个；Wind Erosion 按上面试点模板写，其余 17 个按同一写法新写）：

1. wind-erosion-slow-feeder-dog-bowl（试点模板，照抄）
2. giant-rock-cat-bowl
3. volcano-dog-bowl
4. lake-slow-feeder-cat-bowl
5. landform-magnetic-bowl-set
6. magnetic-wind-erosion-bowl-collar-set
7. magnetic-boulder-bowl-collar-set
8. magnetic-volcano-bowl-collar-set
9. magnetic-lake-bowl-collar-set
10. rrl-wool-felt-sponge
11. european-crystal-dog-collar
12. european-crystal-dog-harness
13. striped-dog-sweater
14. dog-hoodie
15. cinque-terre-dog-harness
16. cat-vest
17. matching-dog-and-owner-tee
18. perfectly-paired-set

### 已核实事实包（只能用这些数，不许编）

- 碗价：Wind Erosion $79.99 / Giant Rock $81.99 / Volcano $83.99 / Lake $85.99；碗+水晶项圈套装 $159.98–$165.98；替换件 PP $24.99、硅胶/不锈钢 $29.99。
- 容量尺寸：Wind Erosion 350 ml、14×14×12.3 cm；Giant Rock 300 ml、22×14×9.5 cm；Volcano 600 ml、22×22×6 cm；Lake 22×22×3.5 cm（品牌不公布容量）。
- 材质结构：PP 碗 + 硅胶盘 + ABS 底座 + 磁铁；方形底座可无限拼合，一个底座配多个碗。
- 清洗耐热：PP 碗和硅胶盘可进洗碗机（上层架）；ABS 底座耐温至 158°F；PP 碗短时微波至 212°F；硅胶盘微波安全至 356°F。
- 磁吸口径（只能照这个写）：磁铁让碗在正常进食时固定在方形 ABS 底座上，"It is not a lock — a determined pet can still lift the bowl off."（不是锁，倔强的宠物还是能把碗端起来。）
- 运费：2 件以上满 $89 包邮（海绵不计入 $89 门槛）；Tee/海绵单 $5.99；其他非包邮单 $9.99。配送 2–4 周。退货 30 天分两步（收货后 15 天内申请，再 15 天内寄回），客服只走 WhatsApp +1 (202) 579-8256。
- 各产品卖点见站内现有产品页事实段落（v60 已核实）；没有的数先空着，不编。

### 铁律

- 只用已核实事实包和站内现有事实段落的数；没有 verified 数的东西一律不写：磁吸拉力、适用犬种/体重、防胀气等健康说法、绝对防翻（tip-proof）说法，一律不写。
- 不改价格、不改运费/退货规则、不写邮箱、不出现 China / Chinese、美制单位。
- 本批只交草稿，不改站代码、不部署、不发布。

### 交货

写到 loop 分支：`archive/pet-fab-copy-2026-12-08.md`，每产品一节（钩子 + FAB 条目 + 参数表沿用注明），另附 STATUS 回执：每页是否写完、哪几项因缺数空着、引用的事实来源。

### 红线

- 不改价格（只改呈现方式）、不改运费/退货规则、不编任何数、不写邮箱、不出现 China / Chinese、不改 main、不部署、不发布、不注册账号、不写凭据。
- 本批未通过 REVIEW 前不开下一批。
