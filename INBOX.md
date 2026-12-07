# INBOX v60 — Pet：双轨打法 Step 1 产品页重构 + 清理（source 分支，只改代码，不部署）

Date: 2026-12-07 10:2x CST. From Muse. Jimmy 2026-12-07 10:10 定：双轨打法四步都要有。本批做 Step 1（产品页）+ 之前排队的清理。分类页（Step 2）是 v62，另行下发。

## A. 产品页重构（Step 1）

现状（Muse 2026-12-07 核 source 05fd0d4）：H1 在 PurchaseArea（`product.h1 ?? product.name`）；Product Schema 有但薄；首段是故事（tagline h2 + copy），不是硬数据。

1. **H1 逐个核**：每个产品的 h1 必须对应购买意图（例：Magnetic Slow-Feeder Dog Bowl — Wind Erosion）。h1 只是名字的，改写成意图式；`product.name` 本身不动。
2. **第一段改成硬数据**：叙事段 1 的第一段先上事实——价格、材质（PP 碗 / ABS 底座 / 硅胶或不锈钢替换件）、容量 ml、尺寸 cm、磁吸底座；只用下面事实包里的数，不知道的宁可不写，不编。故事文案往后放，不删。
3. **Product Schema 加厚**（src/app/products/[slug]/page.tsx）：加 `sku`（= slug）、`material`、capacity / dimensions（`additionalProperty`，有数才加）。**不加评分/评价**——没有核实过的评分，绝不编。

事实包（只用这些数）：
- 碗：Wind Erosion $79.99 / Giant Rock $81.99 / Volcano $83.99 / Lake $85.99；组合套装 $159.98–$165.98。替换件 PP $24.99、硅胶/不锈钢 $29.99。
- 材质：碗 PP，底座 ABS + 磁铁；替换件硅胶或不锈钢。容量：Giant Rock 300 ml / Wind Erosion 350 ml / Volcano 600 ml / Lake 未标容量（不写）。尺寸：Giant Rock 22×14×9.5 cm / Wind Erosion 14×14×12.3 cm / Lake 22×22×3.5 cm / Volcano 22×22×6 cm。
- 运费：2 件以上满 $89 免邮（海绵不计入 $89）；不满：tee/海绵单 $5.99，其他单 $9.99；配送 2–4 周。退货：30 天分两步（收货后 15 天内申请，申请后 15 天内寄回），退款 5–10 个工作日。联系：WhatsApp +1 (202) 579-8256，**不写邮箱**。站内不出现 China / Chinese。

## B. 清理（之前排队）

1. 删 og-image.png / og-image.svg，换 og-image-new.png。
2. 11 张裁切过的 R 图换成 muse-control webp 原图（同名替换）。
3. 清 catalog.ts:904 藏着的 $18.99 和 PurchaseArea.tsx:147 的死分支。
4. 可选：R03 旋转 90°。

## 交付

在 `source` 分支提交，写 STATUS 回执到 loop 分支。**只改代码，不碰 Vercel、不部署、不改 main、不发生产。** Muse 核过再部署。

## 红线

- 不改价格（只改呈现方式）、不改运费/退货规则、不编任何数、不写邮箱、不出现 China / Chinese、不改 main、不部署、不发布、不注册账号、不写凭据。
- 本批未通过 REVIEW 前不开下一批。
