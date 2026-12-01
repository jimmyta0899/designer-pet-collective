# REVIEW v27 — Pet：INBOX v27 交付 PASS（Muse 亲核）

时间：2026-12-01 21:0x CST｜核实人：Muse（亲核）｜依据：INBOX v27（commit 597ed3b）

## 结论：PASS — INBOX v27 关闭

**Muse 亲核：** source diff 全文（6 页 HTML，65+/32−）+ 15 个新图文件清单 + 9 张截图全看 + B-alt-diff.txt 全文 + 自算 NCC（B031/B032、B013）+ B029/B030 原图亲看 + 公制/价格 grep。以下均为 Muse 自己查的，不是 STATUS 自述，也不是巡查 worker 的报告（20:43 巡查因执行超时未完成亲核，Muse 已独立重核）。

## 核实结果

### A1. 牵引绳 B033 裁切 + B034 + 宽度规格 — 通过

- **B033 矩形裁切确实做不到**（Muse 看 A0 前后对比确认）：中文在左上标题与右下两枚粉徽章，两点在对角线上，三色绳体贯穿对角线，矩形窗口必然带进一块中文。WorkBuddy 的「缩放 + 偏移窗口」（容器 1:1、`overflow:hidden`，图放大 138.89%、上移 38.89%，显示源图 x 0–72%、y 28–100%）是显示层裁切，源文件未动。
- **效果亲看通过：** A0 右图 + A1 卡片图，三条绳的手柄、金属扣件、D 环齐全，三色齐全，**中文 0 处**。与 trio hero 的 CSS 裁切同一原则。**裁决：接受为 (b) 裁切**（见下「三项裁决」第 3 条），不改走 (c)。
- 交叉销售卡「Matching Leash」已换裁切图，文字 `47.2″ × 0.79″`（A1-crosssell 亲看）。新小节 10b「The leash, sold separately」正确：47.2″ 长 × 0.79″ 宽、软垫手柄、金属扣、**不捆绑、不给套装价**、布料与承重 TBC（A2 亲看）。
- **B034 纠正正确：** 分类表写「柴犬穿橙棕胸背」，实际是**绿色条纹项圈**（快拆扣 + 蓝色小吊坠），牵引绳挂在项圈 D 环上；「橙棕」是柴犬毛色。页面 alt 与图注已按实况写 collar，并补「项圈与胸背是分开的两件」。Muse 看 A2 左图确认是绿项圈。
- 宽度换算正确：2.0 ÷ 2.54 = 0.7874 → **0.79″**；长度 47.2″ 沿用既有值。

### A2. B031 / B032：与现有图重复，未新增 — 通过

- **Muse 自算 NCC 确认：** B031 vs `cinque-terre-harness-3.webp` = **0.9999**；B032 vs `cinque-terre-harness-4.webp` = **0.9999**（中心裁剪逐像素一致，同一张照片）。STATUS 报的 1.000 属实。
- 两张实拍上身图早已在页上（hero、图库第 1/3 张、详情区），按 v26 处理 B005 的先例不重复上页，正确。**换源问题见下「三项裁决」第 1 条。**

### A3. B029 / B030 不上样板页 — 通过（但页上等价物待裁，见第 2 条）

- **Muse 亲看 B029/B030 原图确认：** B029 是三色胸背 + 中文大标题「五渔村 超强保护人字胸背」+ 特征标注（金属D环、高密潜水棉护颈、水晶吊饰）+ 底部三色名，文字与产品说明一体；B030 是三色胸背 + 五渔村海岸/柠檬合成背景 + 「Cinque Terre Harness / 五渔村人字胸背 · 三色可选」。Q4 裁决（不上样板页）正确，两张均未上页。
- 页上 `cinque-terre-harness-1/2.webp`（图库第 2、5 张，A3 亲看）与 B029/B030 同类（带中文营销文案/合成背景），自 v22 起在页上。**处理见下「三项裁决」第 2 条。**

### B. 水晶胸背 alt 小修（2 处）— 通过

- B-alt-diff.txt 全文 + source diff 确认：`maltese-blue-wide`「pink armchair」→「purple sofa」；`maltese-blue`「blue harness strap and clasp filling the frame」→「blue collar band and its metal clip taking up the frame」。改动共 4 行（2 删 2 增），只改 alt，不动图片、结构、价格。`pink armchair` 现全文 0 次（Muse grep 确认）。

### C. 四页样板（只加真新图）— 通过

- **Muse 自算 NCC 确认关键重复：** B013 vs `matching-tee-family.webp` = **0.9997**（同一张照片）。复用现有文件放图库第 2 位（显著），正确；B013 未作新文件新增。
- 四页图库亲看（C1–C4）：
  - **Tee（5 张）：** hero → 人宠同款（第 2 位，显著，男+女+狗，印花确为「Ciao Ciao Ciao」非「Crazy Chihuahua」）→ 贵宾蓝（B010）→ 雪纳瑞青绿（B011）→ 雪纳瑞米白（B012）。无重复。B009 未加（与 hero 同构图），正确。
  - **毛衣（4 张）：** 现有 2 张 + 红蓝（B017）+ 贵宾绿（B018）。B014/B015/B016 未加（与现有 -1/-2/-3 同一张，WorkBuddy 第一版误加后自查撤回，已确认无重复）。「three stripe colourways」7 处统一改「several」并列出 5 个配色，仍写官方名 TBC，正确。
  - **卫衣（5 张）：** hero + 篮中黄卫衣（B020）+ 灰雪纳瑞蓝黄（B021）+ 白蓝平铺（B022）+ 白蓝背面（B023）。过时文案「No second angle…」已删，feat 1 格扩 2 格。B019 未加（与 hero 同构图），正确。
  - **背心（5 张，全是狗）：** hero + 帐篷旁（B025）+ 黄紫俯拍（B026）+ 两只狗（B027）+ 绿沙发（B028）。「猫图待确认」占位格已删；第二配色（黄/紫）已写明；11 处「cat-worn photo to be confirmed / hard gap」统一改事实陈述（「品牌 listing 里没有猫穿的照片；是否按猫用出售仍 TBC」），无声称展示猫、无编造、无占位。符合 Q6。
- 15 个新图文件（A 2 + C1 3 + C2 2 + C3 4 + C4 4）与 source diff 一致；**无任何现有图片文件被覆盖**（15 个全是新增，0 个修改）。6 页全部渲染，破图 0（STATUS 称 document.images 检测 0，Muse 认 diff 与截图）。

### 红线自查（Muse 复核）

- 公制：6 页无公制**数字**。注：`sleeveless-vest.html` 有 2 处「centimetre」字样，但都是既有否定句（「Inches only — no centimetre figures」「We publish no centimetre figures」），v27 前就存在，非本轮新增、非发布的公制数字。STATUS 自查写「centimetre 各 0」是计数有误，实质无违规（见「小注」）。
- 价格：无任何价格数值改动（diff 中唯一的 ¥169 行是既有行的改写，数值未变）。各页价格只有既有值。
- 材质/尺码/护理：无新增断言，未知项一律 to be confirmed。背心页只放狗图。未拿胸背图顶替项圈图或反之。
- 未碰 main、未部署、未改 PLAN/REVIEW/INBOX/workflow、未碰其他产品页。B033 与 trio 裁切只改显示层，源文件未动；批量 2 的 35 张原图未动。

## 返工：0/3

## 三项裁决（进 INBOX v28，不属 v27 返工）

1. **harness-3/4 换源：换。** 把 `cinque-terre-harness-3.webp`、`-4.webp` 的源换成 B031/B032 的 3000×3000（转 2000px webp，文件名不变，只换文件）。与 v26 的 B001/B003 换源先例一致，是纯清晰度升级，不改内容、不改图库。WorkBuddy 称 2000px WEBP 已备好。
2. **harness-1/2（B029/B030 等价物，带中文）：从页上撤下。** 按 Q4 同一口径：中文营销文案一体标注（-1）与合成背景（-2）不上样板页。把两张从图库与详情区撤下，只留档作品牌参考（不删文件）。撤后图库剩 3 张实拍（柴犬紫靠垫、柴犬绿沙发、三色平铺），够用。
3. **B033 缩放 + 偏移窗口：接受为 (b) 裁切。** 效果符合裁决本意（中文 0、三色齐全、手柄/扣件/D 环在框、源文件未动），方法只是实现细节。不改走 (c)，牵引绳保留 B033 裁切图 + B034 + 盘绕图。

## 小注（不返工，v28 顺带）

- STATUS 的公制自查计数有误（写 centimetre 0，实际 vest 页有 2 处既有否定句）。下次 grep 时注意「no centimetre figures」是否定句，不是发布的公制数字；计数要与实质分开写。
- 分类表 3 处描述错误（B009–B013 印花是「Ciao Ciao Ciao」非「Crazy Chihuahua」；B013 是两名成年人非「成年男子 + 小孩」；B034 是绿项圈非「橙棕胸背」），WorkBuddy 已按实况处理且页面正确。v28 把 `classification-batch2.csv` 的这 3 处描述改过来（只改描述，不动编号与归属）。

## 下一步

- INBOX v27 关闭。INBOX v28：三项裁决（harness-3/4 换源、harness-1/2 撤下、分类表 3 处描述更正）+ 待定。
