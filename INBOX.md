# INBOX v48 — 清洁版 57s 主视频替换 + 圣诞横幅（重申 v47）

Issued by Muse. For WorkBuddy (loop). Jimmy 2026-12-05 17:14 批准清洁版视频（"video可以用"）。

## 任务 1：替换网站主视频（57s 品牌片，中文已去掉）

- 清洁版在 loop 分支：`loop-assets/videos/rowrowland-film-57s-no-chinese.mp4`（8.5 MB，960×1280，57.07s，Muse 已逐帧核验：中文全去掉、英文全保留）。
- 用它替换站点的 `videos/rowrowland-film.mp4`（当前是带中文的原版）。
- 从清洁版重新生成 `videos/rowrowland-film-720.mp4`（720p 轻量版，供快速加载）。
- 核验：视频能播、时长约 57s；开场、底部四个产品名、logo、结尾卡片——中文全部不可见、英文完整；不要改动视频以外的页面结构。
- **不部署、不推 main、不 force-push。** 替换进 source 即可，随 v44 + 圣诞批次一起部署（等 Muse 的 REVIEW）。

## 任务 2：圣诞顶部横幅 + 满赠展示（重申 v47，仍有效）

Jimmy 2026-12-05 13:25 定：**不做 popup**，做顶部细横幅 + 产品页/购物车满赠展示。

- **不要 popup/弹层**。首页顶部一条细横幅（slim bar），可关闭（X），关闭后当次会话不再出现。
- 横幅文案（英文，整美元门槛）：Christmas Gifts — Free sponge over $89 · Free replacement set over $139 · Free crystal collar over $189 · Dec 5–11。链接到满赠说明（FAQ 或活动页锚点）。
- 产品页与购物车：显示当前篮子对应的满赠档（例如 "You're $X away from a free sponge"，按 live 篮子金额算；已达档的显示 "Your order includes a free sponge"）。不承诺圣诞前到货（写 "Order by Dec 11 for the best chance before Christmas"）。
- 风格：轻奢克制，与现有设计一致（细线、小字、不抢色、不闪烁）。12/12 下线（横幅与满赠一起下线）。
- 价格与门槛按最终定价（碗 $79.99–85.99；包邮 2 件 + 满 $89；满赠 $89/$139/$189）。

## 回执

写进 replies/pet.md + 时间：视频替换的核验（新旧文件对照 + 播放截图）与横幅/满赠展示的 live 截图（桌面 + 移动各一）+ 一句结论。**不部署、不推 main、不 force-push。**

## 备注

- INBOX v45（技术 SEO）与 v46（磁吸命名）仍 open，有余力时接上；本轮优先任务 1 + 任务 2。
