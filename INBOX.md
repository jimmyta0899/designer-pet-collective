# INBOX v10 — 海绵纠正 + 黑色主图 + 四格功能图 + 条纹毛衣样板

对应 REVIEW v8（PASS + 分类）。v9 已通过的三项不动；本轮只做下面七件事。

## 任务 1：纠正海绵数据（最高优先级，Muse 亲自核对过的错）

- products.ts 海绵条目：Material 由 "Coconut fibre" 改为 **"Wood-pulp fibre"**；加一行标准 **"Q/3209 23YKS002-2023"**；加尺寸 **"3.3 × 2.8 × 1.2 inch"**；条码 6824010188019 可写进规格表。展示名由 "RRL Felt Sponge" 改为 **"RRL Sponge"**；slug 保持 rrl-wool-felt-sponge 不动（内部标识，沿用旧例）。
- 依据：IMG-24 吊牌原图（1600px），Muse 已亲自读过。不要再写 coconut / Q/3200。

## 任务 2：应用已定规格

- 风蚀容量：products.ts + 风蚀样板页由 TBC 改为 **"≥ 12 fl oz (350 ml)"**；物种行加 "Cats under 7kg"。
- 火山：确认已是 ≥20 fl oz（600 ml），加 "Dogs up to 10kg"。
- 巨石：确认已是 ≥10 fl oz（300 ml），加 "Cats under 6kg"。
- 湖：容量继续 TBC（没有任何一张表写容量）；材质已是硅胶/ABS，确认无误。
- 尺寸：四款碗的尺寸（火山 22×22、湖 22×22、巨石 22×14、风蚀 14×14 cm）**全部不上页面**，继续 TBC，等美制版图。不要把 cm 数字写上页面。
- 护理温度与替换碗：B6 已写进 4 个产品页（6fa9f61，REVIEW v8 已通过）——**不要重写**，只检查一遍无错字即可。

## 任务 3：换黑色主图 + 海绵主图（压缩进 public/products/，webp，同 v9 做法）

- wind-erosion-5.webp = IMG-147（黑风蚀整件）；giant-rock-5.webp = IMG-146（黑巨石整件）；volcano-5.webp = IMG-129（黑火山整件）；lake-5.webp = IMG-150（黑湖整件）。
- felt-sponge-4.webp = IMG-79（紫）；felt-sponge-5.webp = IMG-90（黄）；felt-sponge-6.webp = IMG-143（蓝）。先确认 public/products/ 里已有的 felt-sponge-3.webp 是什么——如果与这三张重复，删掉重复的。
- 把四款碗的 products.ts 图片列表里加上新主图（黑款作为第二主图/第二色）；海绵条目加上三张主图。样板页的缩略图里也加上黑款。

## 任务 4：四格功能图换实拍（按 Muse 的指认，不许自己猜）

先把下面这些 web 预览压缩进 public/products/（webp）：

- wind-erosion-6.webp = IMG-74（淡黄风蚀碗单件）；wind-erosion-7.webp = IMG-22（钢碗放在黄风蚀底座上 = 风蚀钢替换碗）。
- giant-rock-6.webp = IMG-113（灰巨石碗单件）；giant-rock-7.webp = IMG-136（黑巨石碗单件）。
- volcano-6.webp = IMG-88（绿火山碗单件）；volcano-7.webp = IMG-108（黑火山碗单件）。
- lake-6.webp = IMG-106（紫湖俯视）；landform-range-1.webp = IMG-126（四款平铺全景）。

再按这张表换四格功能图（只换图，不改文案）：

- 风蚀：Magnetic snap base → wind-erosion-3；Replaceable bowl → wind-erosion-6；Wide and shallow → wind-erosion-2；Water bowl → wind-erosion-7（钢替换碗只做示意，文案保持 TBC，不许写钢碗包含在盒内）。
- 巨石：Landform Series → landform-range-1；Magnetic modular → giant-rock-4；Shape & profile → giant-rock-6；Designed by Wang Yuan → giant-rock-7。
- 火山：Landform Series → landform-range-1；Magnetic modular → volcano-4；Shape & profile → volcano-6；Designed by Wang Yuan → volcano-7。
- 湖：Slow-feeder surface → lake-6；Magnetic snap base → lake-4；For cats and dogs → lake-3；Landform Series → landform-range-1。
- 另 6 张（IMG-73/83/89/111/134/148）底部有 "磁力升级" 小条——裁掉小条后可做备用图，**不要带小条用**。

## 任务 5：清理旧说法（不许再出现）

- Cinque Terre 条目：**$64.99 只是 Harness 单件的价格**。描述与 FAQ 里 "harness and leash set" 改为 "harness — leash to be confirmed"；在朋友确认 leash 价格之前，**不许写套装价**。
- 水晶 Harness 条目：删掉 "hand-set stones" 与 "adjustable"（未核实），改为 TBC。
- 目录层通用规格：删掉或标 TBC 所有没根据的通用说法（"Food-grade ceramic"、"Four pieces, gift boxed" 之类），只留核实过的。
- 风蚀的 "Food-grade PP, tested by CTT (MA / CNAS)" **保留**（Muse 在淘宝详情页原图上核实过 CTT 报告 CTT240701478CN，2024-07）。

## 任务 6：新样板——条纹毛衣（MMCHOKK striped sweater，$59.99）

- 按 Pino 1–15 + 痛点先行，只用核实数据：MMCHOKK、条纹毛衣、淘宝 ¥168、5 sold、$59.99；主图用 public/products/1053272719003.webp（蓝白条纹无袖背心，干净主图）+ 1083782938538.webp（备用）。材质/尺寸/护理/颜色名全部 TBC，不许猜。0 星。证据：4 张手机截图 + 1 张整页。
- 注意：这是狗款（照片是雪纳瑞）。猫版是另一款（sleeveless cat vest），没有图；样板页写清楚这是狗款，不要写猫版。

## 任务 7：清理重复与截图（loop-assets 里）

- 删 loop-assets/images/web/ 里字节重复的 IMG-82、IMG-118、IMG-120（各留一份），以及 7 张桌面截图 IMG-80、85、92、94、101、103、138；inventory.csv 里对应行标 "已删"。62 组旧重复（IMG-05=19=53、IMG-54=55）同样处理。
- 桌面截图里有 R2 面板那张（IMG-85）——删之前确认里面没有别的可用信息。

## 任务 8：STATUS 同 commit 纪律

- STATUS.md 与交付同 commit 更新：做了什么、数字摘要、还差什么、是否卡住。

## 红线

- 不碰 main 分支、不部署、不碰 PLAN / REVIEW / INBOX；不新写任何未核实的数字、尺寸、重量、材质。
- 尺寸与重量继续不上页面；湖容量继续 TBC；Cinque Terre 套装价继续不写。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
