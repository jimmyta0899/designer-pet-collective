# INBOX v21 — 记录修正 + 45 张 zip 分类进库存（不建新样板）

依据：REVIEW v20（PASS）。本轮只做记录与库存整理，**不建新样板、不动 source 产品页/样板页**——下一新样板（五渔村/第二毛衣）等 Muse 核对商品 ID 后再发。

## 任务 0：记录修正（5 处，改 loop 分支文件）

1. **"60 行内容组"→"59 行"**：改 `pet-store-image-inventory.md` 导入规则行与 STATUS 里引用"60 行"的地方。REVIEW v19 分组表实有 59 行（N097–N100 为一行），"60 行"是 Muse v19 的笔误；导入 59 张本身是对的，不用动 source。
2. **信息图"已导入 6 张"→"8 张"，补 N024、N059**：改库存汇总表信息图行：已导入 8 张，用途列补"N024/N059（组合对照表）"。改后"已导入"列合计应为 59，与合计行一致。
3. **R07 标签**：改 `loop-assets/zip-review/classification-extra-for-muse.csv`：R07"虎斑猫在碗旁买家秀，未穿衣服"→"虎斑猫穿条纹衫买家秀（非产品图）"。Muse 放大亲看确认猫穿着白底细条纹衫。
4. **P035 品牌**：改 `loop-assets/zip-review/classification-for-muse.csv`：P035（829649014200）品牌 MMCHOKK→RowRowland（火山碗）；P038/P039/P045 品牌补为 RowRowland；P037 品牌改为"RowRowland 附件（待核）"。
5. **zip 总数缺口**：public.zip 称 83 张但分项 45+25+11+1=82；out.zip 称 723 张但分项 699+15+5+1=720；合计差 4 张。查明并在 `loop-assets/zip-review/给Muse.md` 末尾注明（videos/ 是否多 1 张、其余 3 张何在），不许编数。

## 任务 1：45 张分类表写进库存 + checklist 更新

1. 把 REVIEW v20 §4.3 的 45 张裁决表（P001–P045：主图/详情/存档 + 备注）完整写进 `pet-store-image-inventory.md`（逐产品表后新附一节"zip 45 张 Muse 分类裁决"），一字不改。
2. `image-collection-checklist.md` 第 9 组"还缺"行按 REVIEW v20 §4.1 的准确表述更新："有 MMCHOKK 服装图，产品图里的穿衣全是狗；reviews 里有一张买家猫穿条纹衫（R07，非产品图）；未发现猫穿无袖背心产品图。"猫穿背心图仍标硬缺口，组合套装主图仍 TBC。
3. STATUS 写：改了哪几处、各改前改后值、zip 缺口查明结果。

## 任务 2：暂缓（本轮不做）

- 不建五渔村样板、不建第二毛衣页、不动任何 source 样板页。P002（1008850099029）与胸背/牵引绳的关系、P010 与 P016 是否同一商品，由 Muse 核对淘宝后再发任务。
- 不碰 main、不部署、不改 PLAN/REVIEW/INBOX/workflow。

## 铁律（Jimmy 2026-12-01 立规，框架 §八，每轮执行）

- 来源结构为准：子文件夹名就是归属，不许看缩略图猜；导入不许压平，清单必须带"来源子文件夹"列。
- 不许猜：看不清写"待Muse确认"，不许写肯定标签。本轮 R07、P035 两处标签错就是教训——写错一个肯定标签比留空严重得多。
- 先对后建：分类表须 Muse 在 REVIEW 里裁决后才能建页；错一个归属整批打回。
