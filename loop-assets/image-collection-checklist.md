# 图片采集清单 — 给 Jimmy

时间：2026-12-01｜依据：INBOX v18 任务 6（Muse 淘宝核实数据）+ 仓库实际文件清点；v19 按 REVIEW v18 裁定更正水晶项圈（1→4）与五渔村（2→5）；v20 按 REVIEW v19 分类裁决导入 59 张新采集图并补四碗主图；v25（INBOX v25）：水晶胸背补入三条并排主图，10 张 → 11 张，状态改为齐全；**v26（INBOX v26）：§8 针织/冲锋衣由 0 → 3 张、ID 更正；§6/§7 注记批量 2 裁决；§1 水晶胸背 11 → 13 张、§3 水晶项圈 4 → 7 张（v26 上页的三张新图）**；**v27（INBOX v41，2026-12-03）：dsh 2026-12-02 交的 pet-v1 46 张（45 张唯一，14 张为修复版）路由进 `loop-assets/` 十个 ASCII 文件夹，§2/§3/§4/§5/§6/§7/§8 计数全数更新，§8 文件→产品对应关系已确认（7a=P004、7b=P005、7c=P008）**
用途：Jimmy 按这份单子从淘宝 App 把缺的图片采回来。**只数仓库里实际存在的文件，不确定的写「待核实」，不编数量、不编淘宝 ID。**

清点口径：
- 「source/products」= `source` 分支 `public/products/` 下的产品图（样板页实际引用）。
- 「images 原图库」= `loop` 分支 `loop-assets/images/`（`web/` 184 张、`full/` 18 张、精选 `IMG-*.jpg` 18 张 + 水晶胸背 13 张 + 批量 2 原图 35 张）。
- inventory.csv 的 `file_A` 字段用的是历史命名（如 `IMG-01-A.png`），与 images 目录现存实体文件名（`IMG-03.jpg` 等）不一一对应，因此 RowRowland 单组精确张数标「待核实」，不硬凑。

---

## 1. 水晶胸背（European Crystal Harness）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1076046091723
- 已有：**13 张，齐全**（均在 `source/products` 与 `images/`）
  - `crystal-harness-trio.webp`（三条并排主图：蓝 / 薄荷 / 粉，标题 European Crystal Harness Series；Jimmy 2026-12-01 补发，经 Muse 上传 `loop-assets/images/`，commit 0b7d35d；v25 起用作样板页 hero 主图）
  - `crystal-harness-main.webp`（粉色平铺，现为图库缩略第 2 张）
  - `crystal-harness-pink.webp` / `crystal-harness-blue-set.webp` / `crystal-harness-mint.webp` / `crystal-harness-white.webp` / `crystal-harness-blue.webp`（4 色平铺 + 蓝套装）
  - `crystal-harness-pink-set.webp`（粉套装含尺码表）
  - `crystal-harness-dogs-pink.webp` / `crystal-harness-schnauzer-blue.webp` / `crystal-harness-cat-blue.webp` / `crystal-harness-maltese-blue.webp`（4 张生活图）
  - `crystal-harness-dogs-pink-both.webp`（v26 新增，原批量 2 的 B004：两只白犬并排、各穿粉胸背，3000×3000 → 2000px WEBP）
  - `crystal-harness-maltese-blue-wide.webp`（v26 新增，原批量 2 的 B002：同只马尔济斯取景更宽、胸背带清楚，3000×3000 → 2000px WEBP）
- 还缺：**无**
- 状态：**齐全（13 张，按去重计；`source/products/` 实存 `crystal-harness*` 文件 14 个，因 `pink` 与 `pink-set` 是同一张图）**。注：`crystal-harness-pink.webp` 与 `pink-set.webp` 是同一张图（sha256 一致，含尺码表的粉套装）；`maltese-blue` 已于 v26 补进图库（与 `maltese-blue-wide` 同次拍摄，前者收紧裁切、后者取景更宽）；`cat-blue` 与 `schnauzer-blue` 的源已按批量 2 裁决换成 3000×3000 高清版（B001 / B003，页面引用不变）；B003/B004 等原图另存 `loop-assets/images/mmchokk-batch2/`。

## 2. 配对 T 恤（Matching Dog Tee）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1084794173424
- 已有：**7 张**（`source/products/1084794173424.webp` 狗版主图 + `matching-tee-family.webp` 父商品家庭主图；**v27 新增 5 张**：`loop-assets/1_matching-tee/1084794173424_3.jpg`～`_7.jpg`，dsh 2026-12-02 采集、Muse 已核验）
- 还缺：人版单卖图（父商品图上人版存在，但单卖与否待核实；**v27 仍无人版单人图**，人宠同款套装页只用现有图，不编、不占位）
- 状态：**细节图已补；人版单人图仍缺**

## 3. 水晶项圈（European Crystal Collar）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=795360795627
- 已有：**11 张**（原 4 张按 REVIEW v18 Muse 亲自清点裁定；v26 新增 3 张，按批量 2 Q2 裁决为 800×800，可用、不重采；v27 新增 4 张修复版，见本节末）：
  - `795360795627.webp`
  - `1010032161097.webp`
  - `1076046091723.webp`
  - `1076034111055.webp`
  - `crystal-collar-golden-retriever.webp`（v26 新增，原 B006：金毛颈部/肩背特写，粉项圈 + 心形吊牌，800×800）
  - `crystal-collar-black-white-dog.webp`（v26 新增，原 B007：黑白短毛犬戴粉项圈，800×800）
  - `crystal-collar-shiba-pearl-glasses.webp`（v26 新增，原 B008：柴犬戴粉项圈 + 珍珠桃心眼镜，造型图，800×800）
- 还缺：尺码表（页上仍 to be confirmed）
- 状态：**上身图已补；尺码表仍缺**。注：批量 2 的 B005（腊肠犬粉项圈 800×800）经 v26 与 `795360795627.webp` 逐图比对，为**同一张照片的不同裁切**（同狗、同品红背景、同心形吊牌），按重复处理，**未重复上页**。
- **v27 新增 4 张（均为修复版，2400×2400）**：`loop-assets/2_crystal-collar/795360795627_3.jpg`～`_6.jpg`，dsh 2026-12-02 修复、Muse 逐张亲看通过。项圈合计 **11 张**。

## 4. 条纹毛衣（Striped Dog Sweater）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1083782938538
- 已有：**7 张**（`source/products/1083782938538.webp`、`1053272719003.webp`；**v27 新增 5 张**：`loop-assets/3_striped-sweater/1083782938538_3.jpg`～`_7.jpg`，dsh 2026-12-02 采集、Muse 已核验）
- 还缺：搜索缩略图的另一配色（灰色雪纳瑞蓝/黄条纹）原图、平铺图
- 状态：**细节图已补；缺 1 配色 + 平铺图**

## 5. 连帽卫衣（Dog Hoodie）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1083781222289
- 已有：**6 张**（`source/products/1083781222289.webp` 黄色连帽贵宾犬主图；**v27 新增 5 张**：`loop-assets/4_hoodie/1083781222289_3.jpg`～`_7.jpg`，dsh 2026-12-02 采集、Muse 已核验）
- 还缺：搜索缩略图的另一配色（灰白雪纳瑞浅灰连帽背心）原图、平铺图
- 状态：**多角度已补；缺 1 配色 + 平铺图**

## 6. 无袖背心（Sleeveless Vest）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1008718827930
- 已有：**6 张**（`source/products/1008718827930.webp`，REVIEW v18 已确认为 1 张，Muse 简述的「0 张」有误）。这 1 张是白狗穿紫/绿背心坐在橙色凳子上、背景绿沙发，**是狗，没有猫穿着的照片**；**v27 新增 5 张**：`loop-assets/5_sleeveless-vest/1008718827930_3.jpg`～`_7.jpg`，dsh 2026-12-02 采集、Muse 已核验——**5 张全是狗穿，仍无猫穿着图**
- 还缺：猫穿着图（红线：不得用狗背心图冒充猫穿）、其他配色 / 尺码表
- 状态：**缺（猫穿着图为硬缺口）**。按批量 2 Q6 裁决（`loop-assets/zip-review/Muse-rulings-batch2.md`）：MMCHOKK 该商品页确实没有猫穿背心的图，**背心页按「只有狗图」做，不等、不编**；这是「现有证据只有狗图」，不是「产品只适合狗」，日后出现猫图再补。批量 2 的 5 张背心图（原 6_无袖背心）已存 `loop-assets/images/mmchokk-batch2/`，用途待对应样板轮次裁决。

## 7. 五渔村（Cinque Terre，胸背 + 牵引绳单卖）
- 淘宝链接（胸背）：https://main.m.taobao.com/detail/index.html?id=1055016425740
- 淘宝链接（牵引绳）：https://main.m.taobao.com/detail/index.html?id=1055931384020
- 已有：**12 个文件位 / 11 张唯一**（REVIEW v18 Muse 亲自清点 `source/products/` 后裁定为 5 张，已更正；**v27 新增 7 个文件位**）：
  - `1008850099029.webp`、`1010326709015.webp`、`1011082620925.webp`（前 3 张审计时 Muse 亲看过是五渔村图）
  - `1055016425740.webp`（胸背本品，按淘宝 ID 判断）
  - `1055931384020.webp`（牵引绳，按淘宝 ID 判断；此 2 张内容 Muse 未逐张亲看）
  - **v27 胸背 +4**：`loop-assets/6a_cinque-terre-harness/1055016425740_3.jpg`～`_6.jpg`
  - **v27 牵引绳 +3**：`loop-assets/6b_cinque-terre-leash/1055931384020_3.jpg`～`_5.jpg`
  - 注：`6a/1055016425740_6.jpg` 与 `6b/1055931384020_5.jpg` 是**同一张图**（md5 `1ebbbee296eb1a60afe3265ed5244f55`），同一张套装图被两个淘宝链接共用，按来源子文件夹铁律两边各留一份，去重计 11 张唯一。
- 还缺：细节 / 上身图（具体张数待核实）
- 状态：**细节图已补 7 张；上身图待核实**。批量 2 注记（按 Q3 / Q4 / Q5 裁决）：胸背组 4 张里 **B029 / B030 不上样板页**（B029 中文标注与产品一体、裁后无新增价值；B030 为海岸合成背景，不符合「实拍、非渲染」）；B031 / B032 是实拍上身图，可用。牵引绳组按 **B033 + B034 计 2 张**；**B035 与 B032 是同一张照片**（同柴犬、同绿沙发、同蓝条纹胸背），图片内容拍的是胸背，故按重复处理、不重复计数，文件仍留在 `mmchokk-batch2/` 存档不删。B033 图内含中文规格（2.0cm × 120cm），按 Q3 裁切后使用，规格以英寸写进页面。

## 8. 功能针织（Technical Knit）与酷感外套（Shell Jacket）
- 淘宝 ID：**已核实**（P004 / P005 / P008）。**v26 更正：Jimmy 缺口说明里「ID 仍未核实」已过时——ID 已核实，不挂起。**
  - P004 针织长袖 · **¥199**
  - P005 功能毛衣 · **¥239**
  - P008 硬壳冲锋衣 · **¥360**
- 已有：**18 张**，每个 ID 各 6 张：`source/products/` 各 1 张主图（`1009355562915.webp`、`1009362202503.webp`、`1010934684362.webp`，Muse 2026-12-01 亲核）+ **v27 每商品新增 5 张**（均为修复版，3000×3000，dsh 2026-12-02 修复、Muse 逐张亲看通过）：
  - P004 针织长袖：`loop-assets/7a_P004-knit-longsleeve/1009355562915_3.jpg`～`_7.jpg`
  - P005 功能毛衣：`loop-assets/7b_P005-functional-sweater/1009362202503_3.jpg`～`_7.jpg`
  - P008 硬壳冲锋衣：`loop-assets/7c_P008-hardshell-jacket/1010934684362_3.jpg`～`_7.jpg`
  - **v27 已确认：文件 → 产品的精确对应关系已定**（Muse 按图片内容核对：7a = P004 针织长袖 ¥199、7b = P005 功能毛衣 ¥239、7c = P008 硬壳冲锋衣 ¥360）。v26 的「对应关系未确认」作废。
- 还缺：配色 / 尺码表（主图 + 5 张详情已有）
- 状态：**ID 已核实、对应关系已确认、每商品 6 张；配色与尺码表仍缺**

## 9. RowRowland（Landform 系列等 150 组）
- 图片库：`loop-assets/inventory.csv` 记录 150 组（IMG-01…150）；实体在 `loop-assets/images/web/`（184 张）、`full/`（18 张 1600px）、精选 `IMG-*.jpg`（18 张）
- 已核实：150 组记录齐全；inventory 里 145 组的变体数有对应文件记录，5 组（IMG-12 / 17 / 20 / 24 / 45）记录的变体数多于列出的文件名——**单组是否真的缺图待核实**
- **v20 新采集图已导入**：Jimmy 新采集 111 张（店铺 ID 2217086672251），按 `REVIEW v19` 分组裁决，每内容组只导一张首选（A/B 近重复只导 A）+ 任务 2 点名的 13 张，共 **59 张**导入 `source/public/products/`，文件名用 `N编号-产品slug`（如 `N019-wind-erosion-hero.png`）。其余 52 张 B/备份图留沙箱备存。
- **四碗主图缺口已补**（v20 样板已换主图）：Wind Erosion → N019、Volcano → N101、Giant Rock → N056、Lake → N063；详情图各组另加 N073/N040、N022、N092/N111、N085/N070。
- 还缺：**猫穿背心图仍为硬缺口**（按 REVIEW v20 §4.1 准确表述：有 MMCHOKK 服装图，产品图里的穿衣全是狗；reviews 里有一张买家猫穿条纹衫（R07，非产品图）；未发现猫穿无袖背心产品图。详见 `loop-assets/zip-review/给Muse.md`）；**组合套装专用主图仍 TBC**（只加了 N024/N059 组合对照表作详情，主图未编）；单组精确到张数待核实。
- 状态：**四碗主图到位；猫穿背心图 + 套装主图仍缺；单组精确到张数待核实**

---

## v27（INBOX v41，2026-12-03）：dsh pet-v1 46 张路由进 loop-assets/
- 来源：dsh 2026-12-02 交 muse-control `images/pet-v1/`（46 张）+ `images/pet-v1-fix/`（14 张修复版）；Muse 已逐张核验（46 张全数下载比对；14 张修复版逐张亲看通过；7a/7b/7c 映射按图片内容确认）。
- 路由位置：`loop-assets/` 下十个 ASCII 文件夹（`1_matching-tee/`、`2_crystal-collar/`、`3_striped-sweater/`、`4_hoodie/`、`5_sleeveless-vest/`、`6a_cinque-terre-harness/`、`6b_cinque-terre-leash/`、`7a_P004-knit-longsleeve/`、`7b_P005-functional-sweater/`、`7c_P008-hardshell-jacket/`），46 个文件位、45 张唯一（`6a/1055016425740_6.jpg` = `6b/1055931384020_5.jpg`，md5 `1ebbbee296eb1a60afe3265ed5244f55`，同一张套装图被两个淘宝链接共用，两边各留一份）。
- 修复版 14 张已替换原版：水晶项圈 4 张（2400×2400）、P004 5 张（3000×3000）、P008 5 张（3000×3000）。其余 32 张与原版逐字节相同。
- 仍缺（本包不补）：人版单人 T 恤图、猫穿无袖背心图（硬缺口）、水晶项圈尺码表、各商品细节特写/平铺图/尺码表（P004/P005/P008 尺码与面料洗涤均未确认，页面不写、不编）。
- 本版计数：§2 2→7、§3 7→11、§4 2→7、§5 1→6、§6 1→6、§7 5→12 位/11 唯一、§8 3→18。

## 红线自查
- 只数仓库实际存在的文件；三处数量按 REVIEW v18 Muse 亲自清点裁定更正：水晶项圈 1→4、五渔村 2→5、无袖背心维持 1（Muse 简述的 0 张有误）。更正所列的 10 个淘宝 ID 文件均已在 `source/products/` 逐个数到，未编数量、未编 ID。
- v25 只改第 1 组：水晶胸背按 `loop-assets/images/` 实存文件重数（ls-tree 实数 11 张，含 Jimmy 补发的 `crystal-harness-trio.webp`），状态由「缺 1 组」改「齐全」；其余组未动。
- 淘宝 ID 只用 Muse 已核实的 ID。**v26 更正：功能针织 / 酷感外套的 ID 已由 Muse 核实（P004 ¥199 / P005 ¥239 / P008 ¥360），原「待查」作废**；仍只写张数与 ID，文件→产品对应关系未写（未确认）。
- v26 其余改动：§6 增批量 2 Q6 裁决注记（背心按只有狗图做）、§7 增 Q3/Q4/Q5 注记（B029/B030 不上页、B035 与 B032 同一张不重复计）、§1 由 11 → 13 张、§3 由 4 → 7 张（v26 上页的三张项圈新图与两张胸背新图）。§2/§4/§5 未动（批量 2 对应图仍在 `mmchokk-batch2/`，未进 `source/products`，用途待各自样板轮裁决）。
- RowRowland 单组张数写「待核实」，未编。
- 五渔村 1055016425740（胸背）/ 1055931384020（牵引绳）两图按淘宝 ID 判断归属，内容 Muse 未逐张亲看，已在第 7 组注明。
- v20 新采集图按 REVIEW v19 分组表导入，N 编号保留、每组只导首选、点名 13 张全数保留；只数实存文件，未编数量/ID；猫穿背心图与套装主图缺口如实标注。2026-12-01 JIMMY 复核两个 zip 后纠正「本批无 MMCHOKK 服装」的错误表述，改为「有 MMCHOKK 服装图且均为狗穿，未发现猫穿背心图」，交接 Muse 确认。
- **v29 新增（Muse 采纳，实测来源 v28）：Seller image pixel dimensions ≠ native resolution. A 3000×3000 file can be an interpolation of a ~1000–1500px original. Before swapping in a 'higher-res' source, verify it is truly native (check high-frequency content / phase correlation, or compare sharpness at matched size) — do not trust the dimensions alone. An upsampled source adds no detail and costs sharpness + file size.**
- **v27 新增**：本批 46 个文件位只数 `loop-assets/` 十个新文件夹实存文件；`6a_6.jpg` 与 `6b_5.jpg` 同一文件按来源子文件夹铁律两边各计 1 位、去重计 1 张唯一；14 张修复版（项圈 4 张 2400px、P004/P008 各 5 张 3000px）经 Muse 逐张亲看通过，dsh 明确为插值放大（非原生高清），页面照常用、不宣称原生；§8 文件→产品对应关系已确认（7a=P004、7b=P005、7c=P008），v26 的「未确认」作废；背心 5 张新增全是狗穿，猫穿着图仍为硬缺口。
