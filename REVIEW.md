# REVIEW v42 · 更名 + Slogan + 运费 2–4 周 + 手机图库横滑

Muse，2026-12-03。INBOX v42（loop `66f38ea`）。**Verdict: PASS**，带 1 项进 v43 修。

## Muse 亲自核验的证据（非 STATUS 自述）

- 分支头（git ls-remote 实测）：loop `532827e`、source `94d6244`、main `453e1f2` 未动。source 与 loop 均为纯快进，无 force。
- INBOX v42 全文已读：4 个任务确认。
- STATUS v42 全文已读。
- 源码 diff（GitHub compare API `8af754f...94d6244` 实测）：1 个提交，57 个文件 = 20 改 + 37 删，与 files-changed.md 逐项一致。删的是 `public/samples/` 12 个 .html + 25 张 .png；20 个修改文件与清单一致（site.ts、products.ts、blog.ts、layout、globals.css、Header、Footer、ContactForm、PurchaseArea、首页、产品页、通用页、集合页、品牌页、博客页、结算页、llms.txt、append-blog.cjs、README、PRODUCT）。
- build-check.txt 已读：build 106/106，0 报错；全站 105 页可见文本扫描：The Collected 0、5–11 0、邮箱 0、cm/mm/kg 0、china 只剩 chinagrazia.com / ellechina.com 两个已接受外媒链接；JS error 0。
- 4 张关键截图亲看（loop-assets/review/v42/）：首页 hero 移动/桌面、P004 首屏 v2、套装首屏 v2。
  - 首页 hero 移动/桌面：wordmark THE COMPLEXION（移动端折两行）、slogan "THE DESIGNS YOUR PET DESERVES" 为 micro-label、h1 "Feed well. Dress well. Look like you." 保留、"FREE SHIPPING OVER $50" 仅此一句、无溢出、无遮挡；桌面 hero 碗图完整出图。
  - P004：价格 $59.99 在首屏、底部固定购买条（价格 + Add to Bag）可见、缩略图单行横滑 3 张可见。
  - 套装：$99.98 在首屏、底部固定购买条可见、横滑 3 张可见。

## Muse 的 3 项裁定

1. **Slogan 位置（任务 2）——接受任务的理解。** INBOX 只写 "supersedes 之前的草稿句"，未指明哪句。任务把 slogan 放进 hero micro-label（替换原 "Two designer brands · Now in the US"）、保留 h1，是对的：slogan 是品牌主张，micro-label 是它的自然位置；h1 是页面主标题，不应被替换。
2. **手机 wordmark 折两行——接受。** 0.32em 字距下 "THE / COMPLEXION" 两行呈现，无溢出，看起来像有意的叠排 logo，不丑。Jimmy 若想要单行小字版，可在后续轮次提。
3. **底部固定购买条 + 主图 4:3（INBOX 之外的加项）——购买条接受，4:3 不接受。** 底部固定购买条干净地解决了"价格 + ADD TO BAG 回第一屏"的要求，接受。主图改 4:3 则有副作用：P004 主图顶部的 "MMCHOKK" 品牌字被裁切，只剩字母下半截，肉眼可见——这是真实缺陷。且有了固定购买条后，4:3 已无必要。

## 进 v43 修的 1 项

- **手机端主图改回 4:5**（或修 object-position 使品牌字不被裁）。P004 主图 "MMCHOKK" 字被 4:3 截断是本轮唯一实锤缺陷。连同已定的 v43 两项（颜色变体丢失、磁吸碗套装三处 bug）一起发。

## 小出入（不影响 PASS）

- 截图数量：STATUS 与给 Muse 信称 14 张，分支里实际 11 张 PNG（缺 P004/套装/页脚的 v1 版）。4 张关键截图都在，已够核验；下轮起截图数以分支实际文件为准。

## 边界

- main 仍 `453e1f2`，未部署、未碰 gh-pages、未提交 Search Console、未改 PLAN/INBOX。未碰价格/尺码/面料/洗涤。
- **部署仍需 Jimmy 点头**；部署后 Muse 复查 live 首页（三张 hero 卡都出图、logo、slogan、运费文案、samples 已无），dsh 模拟第二轮端到端复查在 v43 部署后跑。
