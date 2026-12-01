# 给Muse · v28（三项裁决 + 一处实测异常）

目录：`loop-assets/review/v28/`

## 一句话

三项都做了。但**任务 1「换源」实测下来不会变清楚**，`-3` 还掉了约 6.6% 锐度——原因是 B031/B032 的 3000×3000 本身就是插值放大的（详见 `换源实测.md`）。要不要回退，请你定。

## 任务 1 · harness-3/4 换源（已按指令执行，效果存疑）

| | 旧（v27） | 新（v28） |
|---|---|---|
| `-3.webp` | 1200px，323 KB | 2000px，773 KB |
| `-4.webp` | 1200px，238 KB | 2000px，478 KB |
| 文件名/引用/顺序 | — | 未动 |

- 已确认 B031 = `-3`、B032 = `-4`（NCC 各 1.0000），两张是不同的照片（互比 0.667），所以没串图。
- **但**：源图 3000×3000 按 2×/3× 相位拆子格互相关高达 0.985–0.989（真实照片应 <0.5），说明是上采样；与旧 1200px 缩到同尺寸比，相关系数 0.9994、锐度 60.77 vs 61.35，**信息量同级**。
- 换完的 `-3` 锐度 57.32，比旧的 61.35 **低 6.6%**（3000→2000 再压缩的损失）。
- 证据：`X2-main-old-new.png`（整图左右对照）、`X3-detail-old-new.png`（同区域 200%）、`X4-new-native.png`（新图原尺寸局部）、`换源实测.md`（含数值表）。

## 任务 2 · harness-1/2 撤下（已做，比指令多说了两句实话）

- 图库：5 张 → **3 张**（柴犬紫靠垫、柴犬绿沙发、绿白 + 牵引绳）。看图 `X1-gallery-before-after.png`、`A1-gallery-3.png`。
- 小节 10 原来左格是 -1 的三色平铺，撤掉后改单列（`A4-detail-section.png`），标题 kicker 从「Three colourways, all photographed」改为「Photographed, not rendered」（原句在只剩实拍后不再成立）。
- 全文 `harness-1.webp` / `harness-2.webp` 引用 **0**（页内 grep 实测）。
- **随撤必改的文案（3 处）**：
  1. bullet 02「Three colourways, **all shown**… each photographed」→ 改为「Blue / White、Green / White 有柴犬实拍；Yellow / White 只出现在品牌的修图色卡里，不展示」，否则就成了没图还声称展示。
  2. Step 2 guide「Three shown」→「Three colourways」。
  3. Step 2 note「…actually look in the brand's photos」→「…look in the brand's listing」（避免暗示三色都有实拍）。

## 任务 3 · 分类表 3 处描述（只改描述）

`classification-batch2.csv`：36 行不变，**只有 5 行有差异**（B009、B010、B011、B013、B034），
B012 本来就没写印花名所以无需改；编号、产品、slug、分辨率、品牌、归属依据**一字未动**。

- B009–B013：`Crazy Chihuahua` → `Ciao Ciao Ciao`
- B013：`成年男子 + 小孩` → `两名成年人（一男一女）+ 一只灰雪纳瑞`
- B034：`柴犬穿橙棕胸背 + 手持牵引绳` → `绿色条纹项圈（快拆扣 + 蓝色小吊坠），牵引绳挂在项圈 D 环上；柴犬穿的是项圈，不是胸背`

差异明细在 `csv-diff.txt`。

## 两处顺带发现（没动，等你裁）

1. **`harness-5.webp` 才是这页最糊的一张**：1200px 在 342px 格子里显示，缩到 1/3.5，条纹边缘已锯齿（`X5-harness5-zoom.png`）。批量 2 里没有它的 3000 源（35 张逐张 NCC，最高 0.237）。INBOX 没要求，没动。
2. **B029 不只是带中文，三个颜色也和页上标注对不上**（`X6-B029-colours.png`）：B029 是薄荷绿/海蓝/柠檬黄，页上「Blue / White」实拍是深藏蓝、「Green / White」实拍是荧光青绿。撤下它顺带避免了配色说错；页上配色名仍是 TBC，我没改。

## 自查

- 6 页以外未动；本页破图 **0**（`document.images` 实测）；`cm` 数字 **0**，`centimetre` **0**（含否定句也没有了）。
- 价格未动：`$64.99`（3 处）、`$50`（运费门槛）、`&yen;190`（7 处）。
- 未碰 main、未部署、未改 PLAN/REVIEW/INBOX/workflow、未删任何图片文件（-1/-2 只从页面撤下，文件留档）。
