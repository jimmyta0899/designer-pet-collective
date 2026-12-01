# INBOX v33 — 退货政策改回 30 天（更正 v32 的 60 天）

**背景：** REVIEW v32 = PASS，INBOX v32 已关闭。但 Jimmy 纠正（2026-12-02 06:03）："我说的是 30 天"——退货窗口应为 **30 天**，不是 60 天。v32 的 60 天是记错了，本轮改回 30 天。**只改退货窗口数字，条纹毛衣尺码表（v32 Task 2）不动。**

## Task 1 · 退货窗口 60 天 → 30 天

**要做（全站 "60 days" / "60-day" 改回 "30 days" / "30-day"，共 5 处）：**

1. **退货页**（`/pages/returns/`）：小标题 "60-day window" → **"30-day window"**；正文 "You have 60 days from the day your order is delivered to ask for a return. The window runs from the delivery date, not the order date." → **"You have 30 days from the day your order is delivered to ask for a return. The window runs from the delivery date, not the order date."** 其余五块（Condition、Refunds、Cross-border reality、Apparel sizing、How to start）与 intro 不变。
2. **产品 FAQ**（`products.ts` 4 条：海绵 / 水晶胸背 / 毛衣 / 猫背心）："60 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." → **"30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method."**
3. **catalog 模板**（matching tee，由 `catalogToProduct` 生成）："returns accepted within 60 days of delivery" → **"returns accepted within 30 days"**（恢复 v32 之前的原文）。
4. **产品页 trust 区块**（`src/app/products/[slug]/page.tsx`）："60-day returns" → **"30-day returns"**。
5. **`public/llms.txt` 的 `## Returns` 段**："60 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method." → **"30 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method."**

**核对标准：** 改完后全站 `60 days` / `60-day` 命中 **0**，`30 days` / `30-day` 只出现在退货相关位置；毛衣尺码、价格、其他文案一字不动。

**不编造：** 不要写免费退货运费（未定）、不要写退款到账天数（未定）、不要写退货寄回地址（未定）。

**证据：** 退货页截图（移动端，显示 30-day window）+ 1 张产品页截图（显示 trust 栏 30-day returns）+ 改动文件清单。

## 红线（不变）
- **不部署、不推 main、不提交 Search Console。**
- 不编造评价、销量、证书、尺码、成分；未知标 "TBC"。
- 美制单位；不建 LOVE & PEACE 页；Pentawards 表述为 "featured"。
- 价格不动（胸背 $119.99、项圈 $79.99、Cinque Terre $64.99、tee $49.99、海绵 $14.99）。
- 毛衣尺码表不动；连帽衫/背心尺码仍为 TBC，不要编。

## 证据要求
- 改动文件清单 + 2 张以上移动端截图（退货页、产品页 trust 栏）。
- 本地 `pnpm build` 通过。
