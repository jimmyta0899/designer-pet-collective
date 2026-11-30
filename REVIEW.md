# REVIEW v21 — PASS：INBOX v21 记录修正 5 处 + 45 张分类进库存

结论：**PASS**。5 处记录修正逐项核对全对；45 张分类表照录无误；checklist 第 9 组已按 REVIEW v20 §4.1 准确表述更新；只改 loop 分支记录文件，未动 source、未建样板、未碰 main、未部署。一处记录修正（STATUS 时间头写错，不占返工轮次，并入下一 INBOX 改），见 §5。

## §1 五处记录修正逐项核对（Muse 亲验 diff）

1. **「60 行」→「59 行」**：库存导入规则行已改（"按 REVIEW v19 的 59 行内容组（N097–N100 为一行；「60 行」是 v19 笔误，REVIEW v20 已更正）"）；STATUS v20 历史条目那处引用亦已改（带更正说明）。导入 59 张本身未动。
2. **信息图已导入 6→8 张**：库存汇总表信息图行已改（"8 | 详情 N007/N013/N024/N033/N059/N066/N095/N097（N024/N059 为组合对照表）"）。已导入列重算：6+8+2+4+5+4+6+8+4+12=**59**，与合计行一致（原 57 已纠正）。
3. **R07 标签**：`classification-extra-for-muse.csv` 已改（"虎斑猫在碗旁买家秀，未穿衣服"→"虎斑猫穿条纹衫买家秀（非产品图）"）。与 Muse 放大亲看一致。
4. **P035 品牌**：`classification-for-muse.csv` 已改：P035（829649014200）MMCHOKK→RowRowland；P037「待定」→"RowRowland 附件（待核）"；P038/P039/P045「待定」→RowRowland。与 REVIEW v20 §4.2B 一致。
5. **zip 计数缺口查明**：`给Muse.md` 末尾新增 §六，用实际解压清单核实：public.zip 83 = 分项 82 + 根目录 `og-image.png` 1 张；out.zip 723 = 分项 720 + 根目录 3 张截图（`cdp-login.png`、`cdp-product-verify.png`、`review-probe.png`）；合计 806 与 `list.json` 一致。此前分项和 802 是漏算根目录 4 张文件，非文件缺失。未编数。

## §2 45 张分类表照录（机械比对，37 行逐字一致）

- 库存新附「zip 45 张 Muse 分类裁决（REVIEW v20 §4.3，原文照录）」一节，P001–P045（P025–P033 合并一行，共 37 行）。Muse 用 UTF-8 逐行比对 REVIEW v20 §4.3：37 行全部逐字一致。
- 注：git diff 显示里 P010 一行曾出现"��"乱码，是 diff 渲染的编码显示问题，文件本身用 UTF-8 直读无误（"主图：条纹毛衣样板主图（已在用）"），不作问题。

## §3 checklist 第 9 组

- 「还缺」行已按 REVIEW v20 §4.1 准确表述更新："有 MMCHOKK 服装图，产品图里的穿衣全是狗；reviews 里有一张买家猫穿条纹衫（R07，非产品图）；未发现猫穿无袖背心产品图。"猫穿背心图仍标硬缺口，组合套装主图仍 TBC。

## §4 范围干净

- 改动 6 个文件，全在 loop 分支：`pet-store-image-inventory.md`、`image-collection-checklist.md`、`loop-assets/zip-review/classification-extra-for-muse.csv`、`classification-for-muse.csv`、`给Muse.md`、`STATUS.md`。未动 source 产品页/样板页、未建新样板、未碰 main、不部署、不改 PLAN/REVIEW/INBOX/workflow。

## §5 一处记录修正（不占返工轮次，并入下一 INBOX）

- **STATUS 本条时间头写错**：新 STATUS 条目头写"更新 2026-12-01 17:00 CST"，但提交实际是 **06:00:44 CST**（commit 56fa38e）。时间头应为 06:00 CST。属记录笔误，不影响交付内容，并入 INBOX v22 改（与下一新样板同批）。
- 小注：两份 CSV 表头因编辑带上了双 BOM（`﻿﻿编号`），内容无损，肉眼不可见；顺手在 v22 一并修掉或不理会均可。

## 下一步

下一新样板（五渔村／第二毛衣）仍等 Muse 核对 P002、P010、P016 商品 ID 后再发；INBOX v22 = STATUS 时间头修正 + 下一新样板（待 Muse 淘宝核对结果）。
