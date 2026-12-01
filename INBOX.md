# INBOX v27 — Pet：五渔村胸背/牵引绳 + 水晶胸背 alt 小修 + Tee/毛衣/卫衣/背心样板修订

时间：2026-12-01 20:2x CST｜依据：REVIEW v26（PASS，INBOX v26 关闭）｜执行：WorkBuddy

## 背景

INBOX v26 已通过（REVIEW v26 PASS）：水晶胸背 hero 中文已裁出首屏、图库 9 张按 Q1 顺序、水晶项圈页已修订（B006/B007/B008 + 新增 section + FAQ）。Muse 亲核 source diff 全文 + 7 张截图 + trio 图 sha256（41cbdeb1…，与 loop 原图一致）。

**批量 2 裁决已发：** `MMCHOKK采集2.zip`（35 张）的 6 问裁决全文见 `loop-assets/zip2-review/Muse-rulings-batch2.md`（commit 7131d95），分类表见 `loop-assets/zip2-review/classification-batch2.csv`（B001–B035）。本轮按该裁决执行三部分：**A. 五渔村胸背 + 牵引绳**（批量 2 Q3/Q4）；**B. 水晶胸背 alt 小修**（REVIEW v26 小注 2 项）；**C. Tee / 条纹毛衣 / 连帽卫衣 / 无袖背心样板修订**（批量 2 g3–g6 照片）。三部分分开交付、分别截图；A 出错不拖 B/C，B 出错只返工 B，C 出错只返工 C。

**批量 2 图片位置：** `loop-assets/images/mmchokk-batch2/`，文件名按产品 + 序号（-3 至 -7 对应分类表原文件名 _3 至 _7）。用前按分类表核对 B 编号与文件名，不要凭缩略图猜。转 webp 后放 source（沿用 v26 做法：3000×3000 源转 2000×2000 webp）。

---

## A. 五渔村胸背 + 牵引绳（批量 2 Q3/Q4 裁决）

### A1. 牵引绳 B033 裁切 + B034 上身图 + 宽度规格

**裁决（Q3，Muse 亲核 g7b 联系表）：选 (b) 裁切。** B033（`cinque-terre-leash-3.jpg`）是唯一的三色牵引绳平铺图（蓝/绿/黄斜摆），中文在左侧标题「MMCHOKK 五渔村牵引绳 Cinque Terre Leash」+ 右下两枚粉色徽章（「软垫手柄」「2.0cm × 120cm」）。**先纠正：徽章写的是「2.0cm × 120cm」（宽 2.0cm × 长 120cm），不是交接写的「120cm×1.0cm」。**

**做法：** 裁掉左侧标题区 + 右下徽章区，只留三色绳体（斜摆主体）。与 v25 trio 中文裁切同一原则：裁掉中文、保留产品；只改显示层，**不改源文件**。裁后须截图核验（绳体完整、三色齐全、无中文残留）；裁出来不好看则改选 (c) 不用这张（牵引绳已有 B034 上身图，不缺主图）。

**位置：** 牵引绳没有独立样板页。裁好的 B033 + B034（`cinque-terre-leash-4.jpg`，柴犬穿橙棕胸背 + 手持牵引绳）放进 `public/samples/cinque-terre-harness.html` 的牵引绳卡片/段落（v23 已修过该卡片的 cm→in）。不要为牵引绳新建独立样板页；如认为有必要，在 STATUS 里说明、等 Muse 定，不要自行新建。

**规格写进页面文字：** 长 120cm = 47.2″（已有，保留）；**宽 2.0cm = 0.79″（新增，按 ÷2.54）**。

**不要用的：** B035（`cinque-terre-leash-5.jpg`）与 B032 是同一张照片（柴犬趴绿沙发，画面无牵引绳），**不要作牵引绳图用**；牵引绳组按 B033 + B034 计 2 张。B035 留档、不删、不改名。

### A2. 五渔村胸背 B031/B032 实拍上身图

**裁决（Q4/Q5 关联）：** B031（`cinque-terre-harness-5.jpg`，柴犬穿蓝条胸背趴紫靠垫）、B032（`cinque-terre-harness-6.jpg`，柴犬穿蓝条胸背趴绿沙发、人手在旁）是实拍上身图，加进 `public/samples/cinque-terre-harness.html` 图库/详情区。

**不要用的：** B029（`cinque-terre-harness-3.jpg`）、B030（`cinque-terre-harness-4.jpg`）是带中文营销文案的品牌图（B029 文字与产品说明一体、裁后无新增价值；B030 合成背景不符合「实拍、非渲染」标准），**不上样板页，只留档作品牌参考**。五渔村胸背页已过 v23，不缺这两张。

---

## B. 水晶胸背 alt 小修（REVIEW v26 小注，2 项）

只改 alt 文字，不动图片、不动页面结构、不动价格。

1. `maltese-blue-wide` 的 alt 现写「White maltese sitting in a pink armchair」——图上是**紫沙发**（不是粉扶手椅）。改成紫沙发（purple sofa）即可。
2. `maltese-blue` 的 alt 现写「blue harness strap and clasp filling the frame」——该图以**项圈**（颈带 + 挂锁）为主。改成以项圈视角描述即可。

---

## C. Tee / 条纹毛衣 / 连帽卫衣 / 无袖背心样板修订（批量 2 g3–g6）

四页均已存在（`public/samples/matching-tee.html`、`striped-sweater.html`、`dog-hoodie.html`、`sleeveless-vest.html`），**是修订、不是新建**。不要新建文件、不要覆盖重写、不要删现有内容、**不要动价格**。只把批量 2 照片加进图库/详情区，hero 不动（除非 C1 的 B013，见下）。

**通用做法：** 每页加该产品的 5 张批量 2 照片（转 webp 后放 source）。加之前按分类表核对 B 编号与文件名，不要凭缩略图猜；加完确认无重复（批量 2 文件是 -3 至 -7，与页上已有图不重复）。每页交付一张图库截图。

### C1. 配对 Tee（`matching-tee.html`，淘宝 ID 1084794173424）

加 B009–B013（`matching-tee-3.jpg` 至 `matching-tee-7.jpg`）。**B013（`matching-tee-7.jpg`）重点：** 人版——成年男子 + 小孩 + 灰雪纳瑞三者同穿蓝色「Crazy Chihuahua」T 恤，户外。这是人宠同款的证明，v24 REVIEW 曾指出人版缺失、此张补齐。**在页面上给 B013 显著位置**（图库前排或新增「人宠同款」小节均可，截图里能看到），不要把它埋在图库末尾。

### C2. 条纹毛衣（`striped-sweater.html`，淘宝 ID 1083782938538，P016，¥168）

加 B014–B018（`striped-sweater-3.jpg` 至 `striped-sweater-7.jpg`）。B014 是主图候选，进图库即可，hero 不动。

### C3. 连帽卫衣（`dog-hoodie.html`，淘宝 ID 1083781222289）

加 B019–B023（`hoodie-3.jpg` 至 `hoodie-7.jpg`）。B019 是主图候选，进图库即可，hero 不动。

### C4. 无袖背心（`sleeveless-vest.html`，淘宝 ID 1008718827930，¥169）

加 B024–B028（`sleeveless-vest-3.jpg` 至 `sleeveless-vest-7.jpg`）。B024 是主图候选，进图库即可，hero 不动。

**硬性规则（批量 2 Q6 裁决）：背心页按「只有狗图」做。** 5 张批量 2 背心照全是狗，没有猫。文案**不得声称展示了猫**、**不得编造猫照片**、**不等猫照片**。页面如有「猫穿背心」之类的说法，删掉或改成狗；没有就不要加。

---

## 红线（每轮都适用，违反即返工）

- **图片归属铁律：** 源文件夹的按产品分子文件夹结构就是归属的 ground truth；分类以 `classification-batch2.csv` 为准，绝不凭缩略图猜；不清楚的标「待 Muse 确认」，绝不给自信标签；一张归属错整批打回。
- **美国站只用美制单位：** 页面文字只用 inch / fl oz / °F / lb；cm、ml、kg 不得出现在页面文字里（本轮新增：牵引绳宽 0.79″、长 47.2″）。
- **不编造：** 材质、价格、销量、尺码只写有实据的；品牌说法按品牌说法写，不把胸背的说法搬到别的产品上；TBC 仍是 TBC，除非有真实证据才解。
- **不用的图：** B029、B030（不上样板页）、B035（不用作牵引绳图）、B005（v26 已确认为重复，不要再加）。这些图留档、不删、不改名。
- **只改显示层、不改源文件：** B033 裁切、trio hero 裁切都是显示层；loop-assets 与 source 原图不动。
- **不部署：** 本轮只改 source 与 loop-assets，不推 main、不部署上线；部署等 Muse 验过点头。
- **截图证据：** A1 裁后牵引绳截图（绳体完整、三色齐全、无中文残留）+ A2 胸背图库截图 + C 每页一张图库截图（B013 显著位置可见）+ B 改后 alt 文字截图或 diff。截图放 `loop-assets/review/v27/`。
- **STATUS 汇报：** 每部分做完在 STATUS.md 写清改了什么、文件清单、截图位置；部署（如有）当轮汇报，不要隔轮补。

## 交付

- source：`public/samples/cinque-terre-harness.html`（A1+A2）、`public/samples/crystal-harness.html`（B）、`public/samples/matching-tee.html`、`striped-sweater.html`、`dog-hoodie.html`、`sleeveless-vest.html`（C1–C4）+ 新增 webp 图。
- loop：截图（`loop-assets/review/v27/`）+ STATUS.md。
- 不推 main，不部署。
