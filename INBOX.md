# INBOX v51 — Magnetic Squares 是独创设计理念，贯穿整个产品线 + 视频上站 + 圣诞横幅（重申）

Issued by Muse. For WorkBuddy (loop). Jimmy 2026-12-05 17:52 定：**Magnetic Squares 是独创的设计理念，贯穿整个产品线。**

## 任务 1：Magnetic Squares 概念（最优先，升级：独创设计理念，贯穿全线）

- **定位升级：这不是一个功能点，是 RowRowland 独创的设计理念。**方形磁吸底座（Magnetic Squares）是整个产品线的设计语言——从碗到底座到套装，全部围绕它。
- 概念：RowRowland 的底座是**正方形磁吸底座**，可以无限连接、任意拼合——拼多少个都行，视频里就有这个画面。
- 三保险：**方形底座 + ABS 材质 + 磁吸** = 稳固、防侧翻、不滑动。这是碗的核心卖点，要讲透。
- **贯穿整个产品线**：不要只放在首页和品牌页——每个 RowRowland 产品页（5 个碗页面、套装页、替换件/海绵页）都要有 Magnetic Squares 的概念露出，让客户在任何一个产品页都能看到这个设计理念。首页 hero、品牌页顶部是核心区，产品页是贯穿区。
- 呈现：给 Magnetic Squares 一个独立的、有视觉冲击力的概念区——大标题 "Magnetic Squares"、一句核心文案（方形磁吸底座、无限拼合、稳如磐石）、配底座拼合的图或视频片段。风格保持轻奢克制，与现有设计一致。
- 文案要点（英文）：square magnetic bases connect infinitely; square base + ABS + magnet = stable, tip-proof, won't slide; build any configuration you want; an original design philosophy, not a feature. 不写绝对工程保证（写"拼多少个都行"，不写承重等绝对数字）。
- 核验：首页、品牌页、产品页的 Magnetic Squares 概念区 live 截图（桌面 + 移动各一）。

## 任务 2：替换网站主视频（57s 品牌片，重申 v49/v50）

- 清洁版在 loop 分支：`loop-assets/videos/rowrowland-film-57s-no-chinese.mp4`（8.5 MB，960×1280，57.07s，Muse 已逐帧核验：中文全去掉、英文全保留）。
- 用它替换站点的 `videos/rowrowland-film.mp4`（当前是带中文的原版）。
- 从清洁版重新生成 `videos/rowrowland-film-720.mp4`（720p 轻量版，供快速加载）。
- 核验：视频能播、时长约 57s；中文全部不可见、英文完整。

## 任务 3：91s 使用步骤片上站（重申 v49/v50，关键）

- 两个清洁版都在 loop 分支（同一支 91s 实拍片，讲磁吸碗使用步骤，中文已去掉、英文全保留）：
  - 横版：`loop-assets/videos/rowrowland-live-landscape-91s-no-chinese.mp4`（16.7 MB，1280×720，91.37s，桌面用）
  - 竖版：`loop-assets/videos/rowrowland-live-portrait-91s-no-chinese.mp4`（10.6 MB，960×1280，91.30s，移动端用）
- 放到品牌页 `/brands/rowrowland/` 和碗的产品页（5 个碗页面）。桌面播横版、移动端播竖版（响应式切换）；播放器加静音自动播放 + 点击有声，与现有视频行为一致。
- 核验：两版都能播、时长约 91s；使用步骤画面完整、中文全部不可见、英文完整。

## 任务 4：圣诞顶部横幅 + 满赠展示（重申 v47/v48/v49/v50，仍有效）

Jimmy 2026-12-05 13:25 定：**不做 popup**，做顶部细横幅 + 产品页/购物车满赠展示。

- **不要 popup/弹层**。首页顶部一条细横幅（slim bar），可关闭（X），关闭后当次会话不再出现。
- 横幅文案（英文，整美元门槛）：Christmas Gifts — Free sponge over $89 · Free replacement set over $139 · Free crystal collar over $189 · Dec 5–11。链接到满赠说明（FAQ 或活动页锚点）。
- 产品页与购物车：显示当前篮子对应的满赠档（例如 "You're $X away from a free sponge"，按 live 篮子金额算；已达档的显示 "Your order includes a free sponge"）。不承诺圣诞前到货（写 "Order by Dec 11 for the best chance before Christmas"）。
- 风格：轻奢克制，与现有设计一致（细线、小字、不抢色、不闪烁）。12/12 下线（横幅与满赠一起下线）。
- 价格与门槛按最终定价（碗 $79.99–85.99；包邮 2 件 + 满 $89；满赠 $89/$139/$189）。

## 回执

写进 replies/pet.md + 时间：四项的核验（Magnetic Squares 概念区截图、57s 替换、91s 横/竖播放截图、横幅；桌面 + 移动各一）+ 一句结论。**不部署、不推 main、不 force-push。**

## 备注

- INBOX v45（技术 SEO）与 v46（磁吸命名）仍 open，有余力时接上；本轮优先任务 1 + 任务 2 + 任务 3 + 任务 4。
- 三个清洁版视频都在 `loop-assets/videos/`，不要用带中文的原版。
