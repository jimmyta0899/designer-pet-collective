# v33 改动文件清单

source 分支：`424177a` → 本轮提交。**4 文件，7 处替换，全部是 "60" → "30" 的数字回退，无新增文案。**

| # | 文件 | 替换 | 行 |
|---|---|---|---|
| 1 | `src/app/pages/[slug]/page.tsx` | `"60-day window"` → `"30-day window"`；`You have 60 days` → `You have 30 days` | 19 |
| 2 | `src/app/products/[slug]/page.tsx` | `60-day returns` → `30-day returns`（Good to know 栏） | 201 |
| 3 | `src/lib/products.ts` | 4 条产品 FAQ `"60 days from delivery,` → `"30 days from delivery,` | 335 / 437 / 494 / 632 |
| 4 | `src/lib/products.ts` | catalog 模板 `within 60 days of delivery.` → `within 30 days.`（恢复 v32 前原句） | 767 |
| 5 | `public/llms.txt` | `- 60 days from delivery` → `- 30 days from delivery` | 27 |

## 逐处对照（对 INBOX v33 五条）

| INBOX 条目 | 位置 | 结果 |
|---|---|---|
| 1 · 退货页小标题 + 正文 | `pages/[slug]/page.tsx:19` | `30-day window` / `You have 30 days from the day your order is delivered…` |
| 2 · 4 条产品 FAQ | `products.ts` 335/437/494/632 | 海绵 / 水晶胸背 / 毛衣 / 猫背心，均 `30 days from delivery, on unused items…` |
| 3 · catalog 模板 | `products.ts:767` | `returns accepted within 30 days.`（按 INBOX 恢复 v32 之前原文，未保留 `of delivery`） |
| 4 · 产品页 trust 栏 | `products/[slug]/page.tsx:201` | `30-day returns` |
| 5 · llms.txt Returns 段 | `public/llms.txt:27` | `- 30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method.` |

## 明确未动（逐项核对）

| 项 | 状态 |
|---|---|
| 退货页 intro | 未动：`What you can return, how long you have, and where the refund goes.` |
| 退货页其余五块（Condition / Refunds / Cross-border reality / Apparel sizing / How to start） | 未动 |
| 条纹毛衣 `sizes` 5 行 15 格 | 未动（产物逐格与 v32 相同） |
| 毛衣 specs / copy / FAQ 选码 | 未动 |
| 尺码表下注释 `hand-taken — 1/2″–3/4″` | 未动 |
| `size-guide` 页 Measurements 段 | 未动 |
| 连帽衫 / 背心 / matching tee 尺码 | 仍 TBC，未编 |
| 价格、发货政策、域名、sitemap、robots | 未动 |
| `samples/` 样板页 | 未动 |

## 差异规模

```
public/llms.txt                  | 2 +-
src/app/pages/[slug]/page.tsx    | 2 +-
src/app/products/[slug]/page.tsx | 2 +-
src/lib/products.ts              | 10 +++++-----
4 files changed, 8 insertions(+), 8 deletions(-)
```

（`products.ts` 的 10 行 = 4 条 FAQ × 2 + catalog 1 条 × 2；`git diff` 里除 "60"→"30" 与一处 ` of delivery` 删除外，无其他字符变动。）
