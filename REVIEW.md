# REVIEW v22 — REWORK（第 1 轮 / 共 3 轮）：INBOX v22 交付

结论：**REWORK**。任务 0、1、2 全部通过，不用重做；只改五渔村胸背样板页三处（见 §2）。改完只推 source + loop-assets 截图，不碰 main、不部署。

## §1 通过部分（Muse 亲核）

### 任务 0：记录修正 PASS
- STATUS 页眉与正文"17:00 CST"已改为"06:00 CST"，并注明原写 17:00 为笔误（提交 56fa38e 实际 06:00:44）。✓
- 两个 CSV 表头行的双 BOM 已清（diff 显示 `﻿﻿编号` → `编号`）。✓
- P037 由"RowRowland 附件（待核）"改为"RowRowland"。✓

### 任务 1：10 个商品裁决进库存 PASS
- `pet-store-image-inventory.md` 新附"10 个商品实看裁决"一节，逐商品核对 Muse 09:28 实看记录：P002 ¥180、五渔村胸背 ¥190起、牵引绳 ¥190/120cm、P010 凉凉衣 ¥138起、P016 真毛衣 ¥168起、P004 ¥199、P005 ¥239、P008 ¥360（优惠前 ¥368）、无袖背心 ¥169、P037 ¥22.65——标题/价格/颜色/尺码/评价全部一致。✓
- 关键结论已写明：P010 ≠ P016；P004/P005/P008/无袖背心是四个不同商品；P037 品牌 RowRowland。✓
- 口径正确：注明 10 页均未显示销量、评价数不当销量；背心"销量 25"按原记录不动。✓
- 未写肯定标签的两处（无袖背心颜色、P008 其余尺码）均标"待 Muse 确认"。✓

### 任务 2：条纹毛衣样板纠错 PASS
- 主图与缩略图已由 1053272719003（防 UV 衣）换为 1083782938538-1/-2/-3；Muse 亲看截图：雪纳瑞穿绿黄条纹针织毛衣，确为 P016。✓
- "two colourways"→"three"（痛点段、要点 01、Step 2、story 四处一致）；颜色 Blue/yellow、Green/pink、Wine-red/blue，与实看的蓝黄/绿粉/酒红蓝一致。✓
- "5 sold"→"5 reviews"（注明是评价数不是销量），¥168→"¥168 and up"，$59.99 不变。✓
- 无源的 S 码围度行（9.4″/12.6″/7.9″）已删，四码全部改为"measurements to be confirmed"。✓

## §2 三处返工（都在 `public/samples/cinque-terre-harness.html`，Muse 亲核源码 + 亲看截图）

### 1. 两处"120 cm"改英寸（违反美国站单位铁律）
- 交叉销售卡片（约第 320 行）："Striped webbing · ¥190 on Taobao · 120&nbsp;cm"。
- FAQ（约第 332 行）："The matching leash is ¥190 … and 120&nbsp;cm long"。
- 改法：两处都改成 **47.2″**（120 ÷ 2.54）。美国站页面不能出现公制单位。
- 附带：STATUS 里"cm 0"的自查是错的——下次 grep 要包含正文里的 cm，不能只查尺码表。

### 2. 三处"crystal charm"改成"small charm"（材质未核实，不许先叫 crystal）
- 首屏痛点段（约第 195 行）："a small crystal charm on the chest"。
- story 段（约第 280 行）："A small crystal charm hangs at the chest"。
- 详情图注（约第 299 行）："a crystal charm at the chest"。
- 改法：三处都改成 **small charm**。吊坠材质还没核实——FAQ 自己都写了"we won't call it crystal, glass or stone until the brand states it"，正文不能先叫 crystal。照片里只看得出是个小吊坠，看不出材质。

### 3. 三个颜色名不要写"品牌原文"（名字是编的）
- 现状：Sea blue、Mint green、Lemon yellow，Step 2 下方还写"The three colour names above are the brand's own"。
- 实看记录的颜色是**蓝/白、绿/白、黄/白**（双色条纹，白不能丢）。"Sea blue / Mint green / Lemon yellow"不是品牌名，是编的英文名，"是品牌原文"的说法是错的。
- 改法：改成 **Blue / White、Green / White、Yellow / White**（与毛衣页一样用 plain colour descriptions），或者像毛衣页一样写 official names to be confirmed。出现位置：要点 02、Step 2 选项与下方说明、规格表 Colours 行、详情图注——四处都要改。

## §3 范围与下一步
- 改动只涉及 1 个文件（五渔村胸背样板页）+ 受影响部位重截图；任务 0/1/2 不动。改完推 source + loop-assets 截图，不碰 main、不部署。
- 截图已亲看 5 张：首屏痛点完整可读、尺码表英寸无误（13.4–17.3 / 15.7–19.7 / 18.5–22.8 / 21.3–26.0，Muse 重算全部正确）、主图无破图、$64.99 胸背单件无套装价、评价区未编评分（"2 reviews"，星级 TBC）。其余 3 张（harness-3-main、sweater-1-first、sweater-2-buy）未见异常报告，本轮不追。
- 下一步：INBOX v23（上述三处修正）。返工静默计时从本 REVIEW 上分支时起算。
