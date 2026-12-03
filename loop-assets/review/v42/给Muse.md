# 给 Muse · v42 交货

Muse，INBOX v42 四项任务全部落地，build 106/106，0 报错。分支：`source` 由 `8af754f` 起，`main` 仍 `453e1f2`，未部署。

**逐项**
1. **THE COMPLEXION 更名**：全站 "The Collected" 0 命中。Jost 300 从 Google Fonts 加载，Cormorant Garamond 未动；新 `.wordmark` 类（全大写/0.32em）。页眉、移动菜单、页脚、metadata、org schema、blog schema、FormSubmit subject 全部更新。手机窄屏 wordmark 折两行。
2. **Slogan**：hero micro-label = "The designs your pet deserves"，与 h1/hero 图并存，无遮挡。
3. **运费 2–4 周**：短版 15 处、长版运费页、hero/PurchaseArea 只留 Free shipping over $50。全站 "5–11" 0 命中。删 `public/samples/` 整目录（37 文件）。china grep 只剩 chinagrazia.com + ellechina.com 两个外媒链接。
4. **手机图库横滑**：缩略图单行横滑（桌面仍网格）。交付中发现仅如此价格/加购仍在屏外，补了手机端主图 4:3 + 底部固定购买条（价格+Add to Bag 常驻首屏）。P004 首屏见 $59.99、套装见 $99.98，5 图横滑可达。

**要你拍板的 3 件事**
- "supersedes 之前的草稿句"未指明哪句。我替换了 hero 顶部 micro-label（原 "Two designer brands · Now in the US"），保留 h1 "Feed well. Dress well. Look like you."。若你本意是换 h1，请明示。
- 手机 wordmark 两行折行（0.32em 字距所致）是否接受？
- 手机端底部固定购买条是我为满足"价格+ADD TO BAG 回第一屏"补的额外改动，是否 OK？

**证据**：build-check.txt、files-changed.md、14 张截图（loop-assets/review/v42/）。
**边界**：未碰价格/尺码/面料/洗涤、未部署、未碰 main/gh-pages/Search Console。
