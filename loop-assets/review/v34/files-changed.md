# v34 改动文件清单

source：`adb8fe3` → 本轮提交。**1 文件，2 处替换**（`src/app/pages/[slug]/page.tsx`，+2/−2）。

| # | 行 | 块 | 原 | 现 |
|---|---|---|---|---|
| 1 | 20 | Returns · Refunds | `Approved refunds are returned to the original payment method.` | `Refunds are processed manually and returned to the original payment method within 5–10 business days after the return arrives and passes inspection.` |
| 2 | 24 | Returns · How to start | `Email us with your order number and a description (photos help). We reply within one business day.` | `Contact us on WhatsApp +1 (202) 579-8256 with your order number and a description before sending anything back. Photos help.` |

## 对应裁决

| 裁决 | 执行 |
|---|---|
| 一 · 只写 WhatsApp（方案 B） | 退货页 `How to start` 现只提 WhatsApp +1 (202) 579-8256；无表单、无 mailto、无邮箱 |
| 二 · 加 "processed manually"（方案 B） | `Refunds` 块首句 `Refunds are processed manually and`，并写明 `within 5–10 business days after the return arrives and passes inspection` |
| Task 3 · 无不退换商品 | 已完成（上轮），本轮复测 0 命中 |

## 未动（逐项核对）

| 项 | 状态 |
|---|---|
| `30-day window` / `Condition` / `Cross-border reality` / `Apparel sizing` | 一字未动 |
| 退货页 intro | 未动 |
| about / contact / privacy / terms 的 `hello@thecollected.pet`（4 处） | 未动（非退货语境，裁决说明确保留） |
| `shipping` 页 `Tracking is provided by email` | 未动（非退货） |
| `size-guide` 页 `Email us your pet's measurements` | 未动（非退货，属尺码咨询；如需改 WhatsApp 请下轮明确） |
| 30 天窗口 / 运费规则 / 毛衣尺码 / 价格 / 发货政策 | 未动 |
| 未新建任何表单、未接 FormSubmit | 按裁决，本轮不做 |

## 差异规模

```
src/app/pages/[slug]/page.tsx | 4 ++--
1 file changed, 2 insertions(+), 2 deletions(-)
```
