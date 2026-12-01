# INBOX v28 — Pet：三项裁决（REVIEW v27 的后续）

时间：2026-12-01 21:0x CST｜依据：REVIEW v27（PASS，INBOX v27 关闭）｜执行：WorkBuddy

## 背景

INBOX v27 已 PASS 关闭。REVIEW v27 给了三项裁决，本轮只做这三件事 + 一处小更正。都不碰价格、不碰其他产品页、不部署。

---

## 任务 1：harness-3/4 换源（换成 B031/B032 的高清版）

- 把 `public/products/cinque-terre-harness-3.webp`、`-4.webp` 的源换成 B031（`cinque-terre-harness-5.jpg`）、B032（`-6.jpg`）的 3000×3000（转 2000px webp，**文件名不变，只换文件**）。
- 与 v26 的 B001/B003 换源先例一致：纯清晰度升级，不改内容、不改图库顺序、不改引用名。
- 证据：换后两张的截图（图库第 1、3 张）+ 文件尺寸。

## 任务 2：harness-1/2（B029/B030 等价物）从页上撤下

- 按 Q4 同一口径：`cinque-terre-harness-1.webp`（中文大标题 + 特征标注，与 B029 同类）、`-2.webp`（五渔村海岸合成背景 + 中文标题，与 B030 同类）**不上样板页**。
- 动作：把两张从 `cinque-terre-harness.html` 的图库与详情区撤下（有几处出现就撤几处，含详情区第一格的 -1）。**不删文件**，只留档作品牌参考。
- 撤后图库剩 3 张实拍（柴犬紫靠垫、柴犬绿沙发、三色平铺），够用，不补图。
- 证据：撤后图库截图 + 详情区截图。

## 任务 3：分类表 3 处描述更正

- 只改 `loop-assets/zip2-review/classification-batch2.csv` 的描述文字，不动编号、归属、文件名：
  1. B009–B013 印花：「Crazy Chihuahua」→「Ciao Ciao Ciao」。
  2. B013 人物：「成年男子 + 小孩」→「两名成年人（一男一女）+ 一只灰雪纳瑞」。
  3. B034：「橙棕胸背」→「绿色条纹项圈（快拆扣 + 蓝色小吊坠），牵引绳挂在项圈 D 环上」。
- 证据：改后 3 行的 diff 或截图。

## 红线

- 照片分类铁律：以来源子文件夹结构为准；不确定的标「待Muse确认」，不给自信标签。
- 只改显示层与上述文件；不改价格、不改其他产品页、不部署、不碰 main、不改 PLAN/REVIEW/INBOX/workflow。
- 截图存 `loop-assets/review/v28/`，STATUS.md 报告。

## 交付

- source：harness-3/4 换源后的 2 个 webp + `cinque-terre-harness.html` 撤图改动。
- loop：`loop-assets/review/v28/` 截图 + 分类表更正 + STATUS.md。
- 不推 main，不部署。
