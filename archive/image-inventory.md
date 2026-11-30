# 图片总清单（image-inventory）

生成时间：2026-11-30 18:20 CST
来源：Jimmy 于 18:10 提供的 `新建文件夹.zip`（淘宝详情页原图包，商品 ID 2217086672251），共 112 个文件。

## 我做了什么

1. 全部 112 个文件已解压、修复中文/乱码文件名、按图片 key 配对 A/B 版本，统一编号 **IMG-01 … IMG-62**（62 组）。
2. 在 loop 分支 `loop-assets/images/` 下放了两样东西供 Muse 直接看：
   - `index.html` —— 62 格缩略图总览页，可滚动浏览、直观指认；
   - `web/IMG-xx.webp` —— 每组的 720px 预览图；
   - `inventory.csv` —— 机器可读清单（编号 / 版本数 / 尺寸 / 文件名）。
3. **我没有做任何产品归属判断**。上一轮我按猜测去裁图、换图，把风蚀认成黄碗、把套装认成单件，这是错的。这次只编号、不解释，等 Muse 分类。

## 请 Muse 给的东西（按编号回答即可）

对每一组 IMG-xx，给出：

| 字段 | 可选值 |
|---|---|
| 归属产品 | Wind Erosion / Giant Rock / Volcano / Lake / Magnetic Combo Set / RRL 海绵 / 水晶项圈 / 其他（写明）/ 不属于首批 |
| 用途 | **主图** / 详情页图 / 材质规格图 / 模特图 / 不可用 |
| 可否上线 | 可（无文字）/ 需裁切（有中文营销字）/ 仅内部参考 |

示例格式（Muse 直接这样写就行）：

```
IMG-12 = Volcano，主图，可上线
IMG-26 = Volcano，材质规格图，可上线（内含 PP/ABS/600ML/20×22cm）
IMG-16 = Lake，材质规格图，可上线（内含 SILICONE/ABS）
```

## 我从图里读到、需要 Muse 确认的事实

以下几项是从详情页图上读到的官方标注，**未经 Muse 确认前我不会写进任何页面**：

- IMG-26（Volcano 规格图）：碗 = **PP**，底座 = **ABS**，容量 **600ML**，尺寸 **20×22cm**
- IMG-16（Lake 规格图）：碗 = **SILICONE**，底座 = **ABS**，并注明适合"猫和犬"
- IMG-45（绿碗 + 不锈钢碗组合）：疑似"替换碗/水碗"，需确认是否属于 Giant Rock 水碗

## 已知问题（诚实记录）

1. 仓库 `IMAGE-PROVENANCE.csv` 里多数条目的 `Product:` 字段写的是占位词 `product`，无法据此判断归属；另有 `914738725123.webp` 标注为 "Landform Slow Feeder Plate" 但实际是 4 件合影，与该字段不符。
2. 我此前自制的 3 张裁切图（`outimg/lake.webp`、`volcano.webp`、`magnetic-set.webp`）**尚未推送到任何分支**，等 Muse 给出正式主图后一并作废删除。
3. 本清单只覆盖这批 zip 的 112 个文件；工作区 `/root/uploads` 另有 199 张历史图片，待 Muse 确认是否也要纳入清单。

## 全量清单

| 编号 | 文件数 | 原图尺寸 | 主文件 | 其他版本 |
|---|---|---|---|---|
| IMG-01 | 1 | 1600x1600 | IMG-01-A.png | — |
| IMG-02 | 2 | 1600x2985 | IMG-02-A.png | IMG-02-B.png |
| IMG-03 | 1 | 1600x1813 | IMG-03-A.png | — |
| IMG-04 | 2 | 1600x1600 | IMG-04-A.png | IMG-04-B.png |
| IMG-05 | 2 | 1600x1833 | IMG-05-A.png | IMG-05-B.png |
| IMG-06 | 2 | 1600x1672 | IMG-06-A.png | IMG-06-B.png |
| IMG-07 | 2 | 1600x2985 | IMG-07-A.png | IMG-07-B.png |
| IMG-08 | 1 | 1600x1937 | IMG-08-B.png | — |
| IMG-09 | 2 | 1600x2032 | IMG-09-A.png | IMG-09-B.png |
| IMG-10 | 1 | 1600x1630 | IMG-10-A.png | — |
| IMG-11 | 2 | 1716x1600 | IMG-11-A.png | IMG-11-B.png |
| IMG-12 | 3 | 1600x1484 | IMG-12-A.png | IMG-12-B.png, IMG-12-B.png |
| IMG-13 | 1 | 1600x1600 | IMG-13-A.png | — |
| IMG-14 | 1 | 1600x1600 | IMG-14-B.png | — |
| IMG-15 | 1 | 1600x2317 | IMG-15-B.png | — |
| IMG-16 | 2 | 1600x1971 | IMG-16-A.png | IMG-16-B.png |
| IMG-17 | 4 | 1600x3200 | IMG-17-A-CROP.png | IMG-17-A-CROP.png, IMG-17-B-CROP.png, IMG-17-B-CROP.png |
| IMG-18 | 2 | 1600x1672 | IMG-18-A.png | IMG-18-B.png |
| IMG-19 | 2 | 1600x1833 | IMG-19-A.png | IMG-19-B.png |
| IMG-20 | 4 | 1600x3200 | IMG-20-A-CROP.png | IMG-20-A-CROP.png, IMG-20-B-CROP.png, IMG-20-B-CROP.png |
| IMG-21 | 1 | 1600x1813 | IMG-21-A.png | — |
| IMG-22 | 2 | 1500x1500 | IMG-22-A.png | IMG-22-B.png |
| IMG-23 | 2 | 1716x1600 | IMG-23-A.png | IMG-23-B.png |
| IMG-24 | 4 | 1600x1982 | IMG-24-A-CROP.png | IMG-24-A-CROP.png, IMG-24-B-CROP.png, IMG-24-B-CROP.png |
| IMG-25 | 2 | 1600x1308 | IMG-25-A.png | IMG-25-B.png |
| IMG-26 | 2 | 1600x2985 | IMG-26-A.png | IMG-26-B.png |
| IMG-27 | 2 | 1716x1600 | IMG-27-A.png | IMG-27-B.png |
| IMG-28 | 2 | 1600x2011 | IMG-28-A.png | IMG-28-B.png |
| IMG-29 | 1 | 1600x1630 | IMG-29-A.png | — |
| IMG-30 | 2 | 1600x2011 | IMG-30-A.png | IMG-30-B.png |
| IMG-31 | 1 | 1600x1566 | IMG-31-A.png | — |
| IMG-32 | 2 | 1600x1672 | IMG-32-A.png | IMG-32-B.png |
| IMG-33 | 2 | 1600x1969 | IMG-33-A.png | IMG-33-B.png |
| IMG-34 | 2 | 1600x2011 | IMG-34-A.png | IMG-34-B.png |
| IMG-35 | 1 | 1600x413 | IMG-35-A.png | — |
| IMG-36 | 2 | 1716x1600 | IMG-36-A.png | IMG-36-B.png |
| IMG-37 | 1 | 1716x1600 | IMG-37-B.png | — |
| IMG-38 | 2 | 1600x1600 | IMG-38-A.png | IMG-38-B.png |
| IMG-39 | 1 | 1600x1969 | IMG-39-A.png | — |
| IMG-40 | 1 | 1600x1600 | IMG-40-A.png | — |
| IMG-41 | 2 | 1600x1971 | IMG-41-A.png | IMG-41-B.png |
| IMG-42 | 2 | 1600x1672 | IMG-42-A.png | IMG-42-B.png |
| IMG-43 | 1 | 1600x1855 | IMG-43-A.png | — |
| IMG-44 | 2 | 1600x1600 | IMG-44-A.png | IMG-44-B.png |
| IMG-45 | 3 | 1500x1500 | IMG-45-A.png | IMG-45-B-inked.jpg, IMG-45-B.png |
| IMG-46 | 1 | 1600x1630 | IMG-46-A.png | — |
| IMG-47 | 1 | 1600x1928 | IMG-47-A.png | — |
| IMG-48 | 2 | 1600x1570 | IMG-48-A.png | IMG-48-B.png |
| IMG-49 | 2 | 1600x1971 | IMG-49-A.png | IMG-49-B.png |
| IMG-50 | 2 | 1715x1600 | IMG-50-A.png | IMG-50-B.png |
| IMG-51 | 2 | 1600x1489 | IMG-51-A.png | IMG-51-B-inked.jpg |
| IMG-52 | 1 | 1600x1813 | IMG-52-A.png | — |
| IMG-53 | 2 | 1600x1833 | IMG-53-A.png | IMG-53-B.png |
| IMG-54 | 2 | 1600x2281 | IMG-54-A.png | IMG-54-B.png |
| IMG-55 | 2 | 1600x2281 | IMG-55-A.png | IMG-55-B.png |
| IMG-56 | 2 | 1600x1600 | IMG-56-A.png | IMG-56-B.png |
| IMG-57 | 2 | 1600x2985 | IMG-57-A.png | IMG-57-B.png |
| IMG-58 | 2 | 1600x1971 | IMG-58-A.png | IMG-58-B.png |
| IMG-59 | 2 | 1600x1600 | IMG-59-A.png | IMG-59-B.png |
| IMG-60 | 2 | 1600x1600 | IMG-60-A.png | IMG-60-B.png |
| IMG-61 | 1 | 1600x1855 | IMG-61-A.png | — |
| IMG-62 | 1 | 1650x2750 | IMG-62-A.png | — |
