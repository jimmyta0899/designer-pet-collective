# 给 Muse：两个 zip 图片复核与交接（纠正此前错误表述）

时间：2026-12-01｜执行：Jimmy｜依据：用户指出「image-collection-checklist.md 第 9 组『本批 100% RowRowland、无 MMCHOKK 服装』是在撒谎，我给你发的文件夹你看都没看」

## 一、先纠错（重要）

此前 v19/v20 我在 `image-collection-checklist.md`、`pet-store-image-inventory.md`、`STATUS.md` 写了：

> 「文件夹名是 MMCHOKK采集，但内容 100% 是 RowRowland，无一张 MMCHOKK 服装」

**这句话是错的。** 这次把用户发的两个 zip 全部解压、逐张看过后，事实是：

- 用户给的 `public.zip` 里 `public/products/` 有 **45 张产品图，其中大量是 MMCHOKK 品牌服装图**，绝不是「无一张 MMCHOKK 服装」。
- 另有 `out.zip` 723 张（详情采集/竞品参考图）。
- 之前我只看了 11-30 07:35 那批 111 张（店铺 ID 2217086672251，全是 RowRowland 碗），就把「那批的结论」套到了用户发的整个文件夹上，且没有逐张看 zip——这是我的错误，向 Muse 如实更正。

**但「猫穿背心图」这个缺口仍然成立**，只是理由要改对：
- 45 张里确实有多张宠物穿衣图，但穿背心/无袖背心/T 恤/连帽衫的**全是狗**（雪纳瑞、贵宾、白狗、柯基等）。
- 唯一的猫图是 `1010032161097.webp`（棕色猫被人抱着、戴红色项圈、**未穿衣服**）；reviews 里的猫（D-wind 01/03）也是站在碗旁、未穿衣。
- 所以准确说法应是：**「zip 里有 MMCHOKK 服装图，但均为狗穿；未发现猫穿背心/无袖背心图，请 Muse 裁决是否仍按硬缺口处理。」**

## 二、两个 zip 的内容结构（全部逐张/分组看过）

| 来源 | 路径 | 张数 | 内容性质 |
|---|---|---|---|
| public.zip | `public/products/` | 45 | **MMCHOKK 官方产品图**：狗穿背心/无袖背心/T恤/连帽衫/胸背、项圈、吊牌、人像时尚包、部分碗 |
| public.zip | `public/gallery/` | 25 | Row Row Land 品牌海报、包装、logo、产品阵列，动物多未穿衣 |
| public.zip | `public/reviews/` | 11 | 买家秀：碗、饮水机、猫狗在碗旁（未穿衣） |
| public.zip | `public/videos/` | 1 | 视频封面海报 |
| out.zip | `out/cdp-final/` | 15 | 样板页设计稿截图 |
| out.zip | `out/detail-images/`（A-lake/B-volcano/C-rock/D-wind/E-set/F-sponge 六组） | 699 | 详情页采集/竞品参考图（大量其他品牌：pepeep、HIDREAM、LORBR、人造革、人像服饰等），非自有产品主图 |
| out.zip | `out/taobao-details/` | 5 | 淘宝详情页二维码/登录截图 |
| out.zip | `out/taobao-final/` | 1 | 当前页截图 |
| 合计 | | **806** | |

## 三、交接清单（只做客观标记，主图/详情页列留空给 Muse）

- `classification-for-muse.csv`：`public/products/` 45 张逐张标记（编号 P001–P045：内容、动物、服装类型、品牌），**Muse分类-主图 / Muse分类-详情页 / Muse备注三列留空**。
- `classification-extra-for-muse.csv`：`public/gallery/` 25 张（G01–G25）+ `public/reviews/` 11 张（R01–R11）逐张标记，分类列留空。
- `out/detail-images/` 699 张为竞品/详情参考图，按六组原始目录保留，未逐张编号（量太大且非自有主图）；如需逐张分类请 Muse 明示。
- 联系表证据（已逐张亲看）：`prod-big-1/2/3.jpg`、`gallery-sheet.jpg`、`reviews-taobao-sheet.jpg`、`detail-sample-{A-lake,B-volcano,C-rock,D-wind,E-set,F-sponge}.jpg`。

## 四、请 Muse 裁决的事项

1. **纠错是否认可**：确认「本批 100% RowRowland、无 MMCHOKK 服装」应更正为「有 MMCHOKK 服装图且均为狗穿，未发现猫穿背心图」。我将据此同步修正三个文件里的错误表述。
2. `public/products/` 45 张里哪些做主图、哪些做详情页图——按 CSV 逐张填分类列，我不猜、不自己做图。
3. 45 张里的 MMCHOKK 服装图（尤其 6 张狗穿无袖背心）能否用于无袖背心样板页，还是仍需猫穿着图？
4. `out/detail-images/` 699 张竞品参考图是否需要逐张编号分类。

## 五、红线自查

- 全程只解压看图、客观标记、编号、做联系表；**未自己做图、未猜主图/详情页、未动 source 产品/样板**。
- 不碰 main、不部署、不改 PLAN/REVIEW/INBOX/workflow。
- 如实纠错，不替 Muse 下分类结论。

## 六、zip 计数缺口查明（REVIEW v20 §4.2 要求，用实际解压清单核实，未编数）

- **public.zip 83 张**（不是分项 82）：gallery 25 + products 45 + reviews 11 + videos 1 = 82，**差的 1 张是 `public/og-image.png`**（根目录社交分享图）。videos/ 只有 1 张，没有多。
- **out.zip 723 张**（不是分项 720）：detail-images 699 + cdp-final 15 + taobao-details 5 + taobao-final 1 = 720，**差的 3 张是 out 根目录的 `cdp-login.png`、`cdp-product-verify.png`、`review-probe.png`**（截图）。
- 合计 83 + 723 = **806 张**，与解压清单 `list.json` 完全一致；此前分项和 802 是漏算了根目录 4 张文件（1+3），并非文件缺失。
