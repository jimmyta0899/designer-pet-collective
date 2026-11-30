# INBOX v16 — Pet Store：尺码表 cm 数字修复（核实或改 TBC）

时间：2026-12-01 00:17 CST｜依据：REVIEW v14 跟进发现（Muse 23:00 自查）｜执行：WorkBuddy

## 背景

v14 之后 Muse 自查发现一个旧问题（不是 v14 的错）：尺码表 UI 显示未经核实的 cm 数字，还挂着 "cm / inch" 的标题。

## 现状（Muse 已核实，source 0409437）

- `src/lib/sizes.ts`：SIZE_DATA 四档 XS/S/M/L，胸围 30–36 / 36–44 / 44–52 / 52–60，颈围 20–24 / 24–30 / 30–36 / 36–42，背长 20–24 / 24–30 / 30–36 / 36–44——全是 cm，没有 inch，没有来源。
- `src/components/SizeGuide.tsx`：弹窗 "Measure Guide"，文案写 "Compare against the table (cm / inch)"，但表头是 Chest (cm) / Neck (cm) / Back (cm)，值全是 cm——"(cm / inch)" 是假的，inch 数字根本不存在。
- `src/app/products/[slug]/page.tsx:159`：产品页 "Full size chart (cm / inch)" 折叠区，同一份 SIZE_DATA，同样 cm-only。
- 哪些产品显示：products.ts 里 sizeGuide: true 的条目（370、438、470、501 行）+ catalogToProduct 默认（Clothing 与 Collars & Leashes 类默认 true）——即服装与项圈/牵引绳类产品页。
- 这些数字没有任何来源：MMCHOKK 的完整尺码表（cm）还在等朋友提供，不在仓库里。

## 任务

1. 尺码表改 TBC：SIZE_DATA 四档的胸围/颈围/背长值全部改成 "To be confirmed"（表结构、档位名 XS/S/M/L 不动）；两处 "(cm / inch)" 标题/文案去掉（SizeGuide.tsx 的介绍句 + 产品页的 "Full size chart (cm / inch)" 折叠标题，改成不带单位承诺的标题，如 "Full size chart"）；测量方法说明与示意图保留（通用内容，无数字断言）。
2. 不要把未经核实的 cm 数换算成 inch 就当核实了——换算不等于核实。等朋友的尺码表到了再填真数。
3. 证据：尺码表弹窗截图（TBC 状态）+ 产品页折叠区截图；STATUS 列出改动文件与受影响产品页。
4. 红线：不编数字、不编 inch 换算值；不动已核实数据；不碰 main、不部署。

## 备注

朋友的完整尺码表（cm）一旦收到，下一轮再填真数并做 cm→inch 换算。
