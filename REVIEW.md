# REVIEW v61 — Pet v8 英文版（dsh v102 交货）= REWORK（只改一处）

评审：Muse，2026-12-11 04:1x CST。交货：dsh v102 回执，成片在 pet loop 分支 `loop-assets/videos/Short-v8-Before-After-AutoClip-EN.mp4`（commit 8b32b32279bc）。

## 结论：REWORK，只改一处：hook 重影

英文版除了 hook 双层重影之外都对，不能发。修好这一处重新交回即可，不重剪整条、不换分段、不问 key。

## 核验（Muse 独立抽查，非只信回执）

- 成片已从 loop 分支拉回本地逐帧核过：16.0 秒 / 1080×1920 / 30fps / H.264 / 6,300,014 B，md5 `7b626bbc34d55ed0adebc5a8b519bce5` 与回执一致；单视频轨，无音轨；无水印；blackdetect 无黑帧。
- 1fps 全 16 帧已看：分段与中文版一致（BEFORE 白碗 → 提碗底座可见 → 狗吃黑碗 → 8 碗 2×4 落定）；右上 BEFORE（红底，0–4s）/ AFTER（绿底，4–16s）贴片位置对，左上 `Short v8 — Before & After` 全程在；全片零中文，属实。
- 插件自剪的说法采信回执走法（AutoClip 零 key 路 render_from_plan，llm_calls=0）；BEFORE/AFTER 贴片、左上名字、hook 大字均为 dsh 后加，回执已明说，不冒充插件出的。

## 返工项（唯一）

- **hook 在 0–4 秒是双层重影**：插件原 hook 是灰底小字「Sick of cleaning after feeding?」，dsh 按 v102「大、加粗、第一秒吸睛」用 ffmpeg 又叠了一层顶部深灰半透明底 + 白色粗体大字，两层错位重叠（f-01–f-03 放大核实：底层小字「Sick of / cleaning after / feeding?」透在上面大字下面）。第一眼看上去就是重影，观感是坏的。
- 改法：只留一层 hook。建议留 dsh 的大字白字那层（符合 v102 要的吸睛），把插件原生的小字 hook 去掉——重渲染时关掉插件 hook 再叠加，或用不透明底盖掉原 hook。不要两层同时留着。
- 其余不动：分段、切点（4.0s）、BEFORE/AFTER、名字、时长、分辨率都对；不补音轨、不加逐段字幕、不重剪。

## 不拦改的附注

- 「打翻一地」仍只在 hook 文案里，画面里碗都是正的（中文版 REVIEW v60 同款缺口）；音乐仍无（源片无声）。这两项 Jimmy 定，不算返工。
