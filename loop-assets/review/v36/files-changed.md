# v36 改动清单 · 退货寄回地址

来源：Jimmy 2026-12-02 08:57 CST 给出地址原文 `933 64th st., Brooklyn, New York, 11219, USA`。
用途判定：v32 起挂着的「退货寄回地址未定」是当时唯一未落地项，Jimmy 在助手列出该项后直接给出地址 → 作为退货寄回地址落地。

## 改动文件：1 个（`src/app/pages/[slug]/page.tsx`），2 处

### 1. `returns` 块新增 `Return address`（放在 `How to start` 之后）

```
{ h: "Return address", p: "933 64th St, Brooklyn, NY 11219, USA. Send the parcel here only after we've confirmed the return — please don't ship anything back before that." }
```

- 地址按美式标准写法规范化：`933 64th St, Brooklyn, NY 11219, USA`（原文 `933 64th st., Brooklyn, New York, 11219, USA` → 街道缩写统一、州名用 `NY`、去多余标点；**门牌/街道/城市/邮编/USA 一字未改**）。
- 后半句沿用退货页一贯的「先确认再寄」逻辑，避免顾客未沟通就直邮。

### 2. 原 `Cross-border reality` 段改写为 `Where returns go`

必须同步，否则页面自相矛盾：

| | 原文 | 现在 |
|---|---|---|
| 小标题 | Cross-border reality | Where returns go |
| 正文 | Returning an item **to China** is costly and slow. For defective or incorrect items, we'll arrange a replacement or refund without asking you to ship back where impractical. | Returns go to **our US address below, not back to where the parcel shipped from**. For defective or incorrect items, we'll arrange a replacement or refund **without asking you to ship anything back**. |

原因：原文说「寄回中国又贵又慢」，而新地址在纽约布鲁克林，两句放在同一页会互相打脸。改写只做事实对齐，**没有新增运费承担方、没有写谁付邮费**（该项仍按 Jimmy 已定口径，但站内未落文字）。

## 未动

- `30-day window`、`Condition`、`Refunds`（含 `processed manually` + `5–10 business days`）、`Apparel sizing`、`How to start`（WhatsApp + 表单入口）、intro —— 逐字未动。
- 价格、发货政策、毛衣尺码 15 格、`llms.txt`、联系表单、全站去邮箱结果 —— 未动。
- 地址**只写进退货页**，没有加到 contact / terms / privacy / Organization schema（见给Muse 待裁 1）。

## 统计

- 1 文件，v36 部分 +2/−2（相对 source `f3a3197`）；`git diff --stat` 显示的 20/12 含 v35 未提交改动。
