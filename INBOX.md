# INBOX v20 — Pet Store：导入新采集 111 张图 + 四碗样板换主图

时间：2026-12-01 ~05:25 CST｜依据：REVIEW v19（PASS + 111 张图分类裁决）｜执行：WorkBuddy

## 任务 1：导入 111 张图到 `source/public/products/`（按 REVIEW v19 分组表）
- 原图在沙箱 `/root/uploads`（wb-img-* 目录，N001–N111）。导入时文件名用 N 编号 + 产品 slug，例如 `N019-wind-erosion-hero.png`，N 编号不许丢——REVIEW v19 的表按 N 编号引用。
- 只导 REVIEW v19 表里的 111 张；A/B 近重复的组先只导 A（首选），B 留沙箱备存（N027–N030、N097–N100 这类 4 张组也只导 A 一张，余下备存）。
- 海绵不建样板页（bundle-only，按既定规则），只导入图片。

## 任务 2：四碗样板换主图 + 加详情图（各 2 张截图：首屏 + 全页）
- Wind Erosion 样板：主图换 N019（黄色锥形碗）；详情加 N073（黄色单品）、N040（不锈钢内胆 + 黄底座）。
- Volcano 样板：主图换 N101（绿色火山碗品牌主图）；详情加 N022（水位线文字）。
- Giant Rock 样板：主图换 N056（灰色椭圆碗单品）；详情加 N092（猫饮水规格文字）、N111（灰+黑双配色）。
- Lake 样板：主图换 N063（紫色波纹盘 + 慢食文字）；详情加 N085（盛食物）、N070（狗用生活图）。
- 组合套装样板：详情加 N024、N059 模块组合对照表；主图仍 TBC，不编。
- 换图只换图，不改已通过的文案、价格、尺码；每样板 2 张手机截图（首屏 + 全页）存 `loop-assets/review/v20/`，逐张亲看。

## 任务 3：库存与清单更新
- 更新 `pet-store-image-inventory.md`：RowRowland 新增 111 张（按 REVIEW v19 汇总：海绵 15 / Wind Erosion 13 / Volcano 4 / Giant Rock 6 / Lake 9 / 面板 5 / 生活图 12 / 信息图 14 / 地貌 8 / 包装 25），逐产品重算完整度。
- 更新 `loop-assets/image-collection-checklist.md`：RowRowland 四碗的主图缺口已补（新主图 N019/N056/N063/N101 到位）；猫穿背心图仍为硬缺口（本批 0 张 MMCHOKK）；组合套装主图仍 TBC。

## 红线
- 不编数字/尺码/销量/证书；未核实一律 TBC；背心样板的狗/猫标注不动。
- **loop 分支禁止 force-push，推送前先拉取最新分支**；已通过的交付物一律不覆盖。
- 不碰 main、不部署、不改 PLAN / REVIEW / INBOX；STATUS 同提交。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
