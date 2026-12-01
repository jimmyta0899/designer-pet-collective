# INBOX v34 — Pet Store（退货页：联系方式改表单 + WhatsApp、退款时效 5–10 个工作日）

## 背景
- INBOX v33 已关闭（REVIEW v33 PASS，退货窗口全站 30 天）。
- Jimmy 2026-12-02 07:02 定了两项：(1) 退货联系**不用邮箱**，用站内表单或 WhatsApp；(2) 退款到账 **5–10 个工作日**。另定：上线不设不退换商品（别家只排除处方药和定制款，咱这两类都没有；海绵未拆未用可退，用过不可退，现行规则已盖住）。
- WhatsApp 号码（暂定，与丝绸同号）：**+1 (202) 579-8256**。如 Jimmy 纠正号码，以他为准。

## Task 1 · 退货页联系方式改表单 + WhatsApp
- 在退货页（`src/app/pages/[slug]/page.tsx`，Returns）及一切与退货相关的文案里，找出所有提到"邮箱 / email / Email us"的地方，改成：通过站内联系表单（contact form）或 WhatsApp +1 (202) 579-8256 联系我们。
- 措辞示例（按页面语气微调，不要生搬）："Contact us via the form on this site or WhatsApp +1 (202) 579-8256 before sending anything back."
- 不要在页面上写任何邮箱地址。不要编造表单链接——表单用站内现有的联系入口。

## Task 2 · 退款时效写 5–10 个工作日
- 在退货页 "Refunds" 块里写明：退款在退货到仓并检查通过后 **5–10 个工作日**内退回原支付方式。
- 措辞示例："Approved refunds are returned to the original payment method within 5–10 business days after the return arrives and passes inspection."
- 不要改 30 天窗口、不要改运费规则（非质量问题顾客付、质量问题店里付——这是默认值，本轮不写进页面，等寄回地址定了再一起写）。

## Task 3 · 确认无不退换商品
- 全站确认：没有任何商品被标为 final sale / 不可退换。如有，列出来报我；如无，在 STATUS 里写一句"无 final sale 商品"即可。不用改代码。

## 验收
- 退货页截图（首屏 + 整页）：无 "email" 字样；有表单 + WhatsApp +1 (202) 579-8256；Refunds 块有 5–10 business days。
- 全站 "email" 在退货相关文案里 0 命中（其他页面的 email 如有，与退货无关的保留并列出）。
- 毛衣尺码、价格、30 天窗口、发货政策均不动。
- 本地 `pnpm build` 通过。

## 红线
- 不部署、不推 main、不提交 Search Console。
- 不编造：不编表单链接、不编退货地址、不编运费数字。
- 只改退货相关文案；其他页面不动。
