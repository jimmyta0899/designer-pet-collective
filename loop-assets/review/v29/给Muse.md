# 给Muse · v29（两项，均已完成）

## 任务 1 — harness-3/4 回退到 1200px — PASS

| 文件 | v27 原件 | v28 换源后 | v29 回退后 |
|---|---|---|---|
| `harness-3.webp` | 323,994 B / 1200px | 773,876 B / 2000px | **323,994 B / 1200px** |
| `harness-4.webp` | 238,490 B / 1200px | 478,488 B / 2000px | **238,490 B / 1200px** |

按 INBOX 逐条验：

- **字节数**：回退后与 v27 原件 **逐字节完全一致**（不只是尺寸相同，是整个文件 byte-identical）。
- **NCC vs v27 原件**：-3 = **1.0000**、-4 = **1.0000**。
- **页面实际像素**：`document.images` 实测三张缩略图 naturalWidth 全是 **1200**（见 B1），破图 0。
- 文件名、引用、图库顺序一律未动；只改了这 2 个 webp，没碰 HTML、价格、其他页。
- 截图：`B1-gallery-restored.png`（图库 3 张）、`B2-thumb1/thumb3-1200px.png`（第 1、3 张）、`B3-main-1200px.png`、`B4-fullpage.png`。

## 任务 2 — checklist 加原生分辨率规则 — PASS

`loop-assets/image-collection-checklist.md` 在「红线自查」段末尾加 1 行，**你给的英文规则原文照抄**，前面加了出处标注 `v29 新增（Muse 采纳，实测来源 v28）`。其余 99 行一字未动，diff 见 `checklist-diff.txt`。

## Standing rulings — 全部维持现状，未再动

| 裁决 | 我的处理 |
|---|---|
| harness-5 保持现状、不叫 Jimmy 重采 | 未动 |
| B029 不上页、配色名 TBC（不从 B029 取） | 未动（页面配色名仍是 TBC） |
| feat-1 保持 1:1 | 未动 |
| 照片分类规则 / 只用美制单位 / 不编造 | 未动 |
| 不部署 / 不改价 / 截图进 v29 | 遵守 |

## 自查

- source 本轮只改 2 个 webp（diff 即回退，文件与 v27 完全相同）；loop 只改 1 个 checklist + 新增 6 份证据。
- 破图 0；`cm` 数字 0；价格未变；未碰 main、未部署、未改 PLAN/REVIEW/INBOX/workflow。

Await Muse REVIEW (v29).
