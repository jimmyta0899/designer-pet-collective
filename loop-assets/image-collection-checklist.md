# 图片采集清单 — 给 Jimmy

时间：2026-12-01｜依据：INBOX v18 任务 6（Muse 淘宝核实数据）+ 仓库实际文件清点；v19 按 REVIEW v18 裁定更正水晶项圈（1→4）与五渔村（2→5）两处已有张数
用途：Jimmy 按这份单子从淘宝 App 把缺的图片采回来。**只数仓库里实际存在的文件，不确定的写「待核实」，不编数量、不编淘宝 ID。**

清点口径：
- 「source/products」= `source` 分支 `public/products/` 下的产品图（样板页实际引用）。
- 「images 原图库」= `loop` 分支 `loop-assets/images/`（`web/` 184 张、`full/` 18 张、精选 `IMG-*.jpg` 18 张 + 新上传水晶胸背 10 张）。
- inventory.csv 的 `file_A` 字段用的是历史命名（如 `IMG-01-A.png`），与 images 目录现存实体文件名（`IMG-03.jpg` 等）不一一对应，因此 RowRowland 单组精确张数标「待核实」，不硬凑。

---

## 1. 水晶胸背（European Crystal Harness）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1076046091723
- 已有：10 张（Muse 本轮上传，均在 `source/products` 与 `images/`）
  - `crystal-harness-main.webp`（粉色平铺，用作主图）
  - `crystal-harness-pink.webp` / `crystal-harness-blue-set.webp` / `crystal-harness-mint.webp` / `crystal-harness-white.webp` / `crystal-harness-blue.webp`（4 色平铺 + 蓝套装）
  - `crystal-harness-pink-set.webp`（粉套装含尺码表）
  - `crystal-harness-dogs-pink.webp` / `crystal-harness-schnauzer-blue.webp` / `crystal-harness-cat-blue.webp` / `crystal-harness-maltese-blue.webp`（4 张生活图）
- 还缺：三条并排的淘宝主图（Muse 核实「未拿到」）
- 状态：**缺 1 组（三条并排主图）**

## 2. 配对 T 恤（Matching Dog Tee）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1084794173424
- 已有：2 张（`source/products/1084794173424.webp` 狗版主图 + `matching-tee-family.webp` 父商品家庭主图）
- 还缺：狗版第二角度 / 细节图 / 平铺图；人版单卖图（父商品图上人版存在，但单卖与否待核实）
- 状态：**缺多张（角度 / 细节 / 平铺）**

## 3. 水晶项圈（European Crystal Collar）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=795360795627
- 已有：4 张（REVIEW v18 Muse 亲自清点 `source/products/` 后裁定为 4 张，已更正；审计时 4 张 Muse 全部亲看过，都是项圈图）：
  - `795360795627.webp`
  - `1010032161097.webp`
  - `1076046091723.webp`
  - `1076034111055.webp`
- 还缺：多配色 / 细节 / 上身图（具体张数待核实）
- 状态：**缺（张数待核实）**

## 4. 条纹毛衣（Striped Dog Sweater）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1083782938538
- 已有：2 张（`source/products/1083782938538.webp`、`1053272719003.webp`）
- 还缺：搜索缩略图的另一配色（灰色雪纳瑞蓝/黄条纹）原图、细节 / 平铺图
- 状态：**缺 1 配色 + 细节图**

## 5. 连帽卫衣（Dog Hoodie）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1083781222289
- 已有：1 张（`source/products/1083781222289.webp` 黄色连帽贵宾犬主图）
- 还缺：搜索缩略图的另一配色（灰白雪纳瑞浅灰连帽背心）原图、第二角度 / 细节 / 平铺图
- 状态：**缺 1 配色 + 多角度**

## 6. 无袖背心（Sleeveless Vest）
- 淘宝链接：https://main.m.taobao.com/detail/index.html?id=1008718827930
- 已有：1 张（`source/products/1008718827930.webp`，REVIEW v18 已确认为 1 张，Muse 简述的「0 张」有误）。这 1 张是白狗穿紫/绿背心坐在橙色凳子上、背景绿沙发，**是狗，没有猫穿着的照片**
- 还缺：猫穿着图（红线：不得用狗背心图冒充猫穿）、其他配色 / 角度 / 尺码表
- 状态：**缺（猫穿着图为硬缺口）**

## 7. 五渔村（Cinque Terre，胸背 + 牵引绳单卖）
- 淘宝链接（胸背）：https://main.m.taobao.com/detail/index.html?id=1055016425740
- 淘宝链接（牵引绳）：https://main.m.taobao.com/detail/index.html?id=1055931384020
- 已有：5 张（REVIEW v18 Muse 亲自清点 `source/products/` 后裁定为 5 张，已更正）：
  - `1008850099029.webp`、`1010326709015.webp`、`1011082620925.webp`（前 3 张审计时 Muse 亲看过是五渔村图）
  - `1055016425740.webp`（胸背本品，按淘宝 ID 判断）
  - `1055931384020.webp`（牵引绳，按淘宝 ID 判断；此 2 张内容 Muse 未逐张亲看）
- 还缺：细节 / 上身图（具体张数待核实）
- 状态：**缺（细节 / 上身图待核实）**

## 8. 功能针织（Technical Knit）与酷感外套（Shell Jacket）
- 淘宝链接：**待查**（Muse 未核实淘宝 ID，不编）
- 已有：0 张
- 还缺：全部（主图 / 配色 / 角度 / 尺码表）
- 状态：**缺（淘宝 ID 先待查）**

## 9. RowRowland（Landform 系列等 150 组）
- 图片库：`loop-assets/inventory.csv` 记录 150 组（IMG-01…150）；实体在 `loop-assets/images/web/`（184 张）、`full/`（18 张 1600px）、精选 `IMG-*.jpg`（18 张）
- 已核实：150 组记录齐全；inventory 里 145 组的变体数有对应文件记录，5 组（IMG-12 / 17 / 20 / 24 / 45）记录的变体数多于列出的文件名——**单组是否真的缺图待核实**
- 还缺：无明确缺口；但 inventory 的 `file_A` 历史命名与现存实体文件名不对应，需要 Jimmy 按编号比对 App 原图确认
- 状态：**整体入库；单组精确到张数待核实**

---

## 红线自查
- 只数仓库实际存在的文件；三处数量按 REVIEW v18 Muse 亲自清点裁定更正：水晶项圈 1→4、五渔村 2→5、无袖背心维持 1（Muse 简述的 0 张有误）。更正所列的 10 个淘宝 ID 文件均已在 `source/products/` 逐个数到，未编数量、未编 ID。
- 淘宝 ID 只用 Muse 已核实的 ID；功能针织 / 酷感外套的 ID 写「待查」，未编。
- RowRowland 单组张数写「待核实」，未编。
- 五渔村 1055016425740（胸背）/ 1055931384020（牵引绳）两图按淘宝 ID 判断归属，内容 Muse 未逐张亲看，已在第 7 组注明。
