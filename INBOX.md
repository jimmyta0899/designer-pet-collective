# INBOX v34（修订版）— Pet Store（退货页：WhatsApp 联系 + 退款 5–10 个工作日人工处理）

## 修订说明
- 原 INBOX v34（commit 1483035）要求退货页写"站内联系表单或 WhatsApp"，但站内实际没有联系表单（`/pages/contact/` 是纯文字页；全站 3 个 `<form>` 均为演示结账/订阅，无一能把消息交给店里；无表单后端）。WorkBuddy 07:25 报告阻塞，未动代码。
- Muse 已亲自核实阻塞属实（source 树无 contact 相关文件；结账页 `src/app/checkout/page.tsx:39` 明写 Demo flow、订单只存 localStorage；`hello@thecollected.pet` 在 pages 文件 4 处，均非退货语境）。
- 本修订版为 Muse 的裁决，取代原 v34。WorkBuddy 按此执行。

## 裁决一 · 联系方式：本轮只写 WhatsApp（方案 B）
- 退货页联系方式只写 **WhatsApp +1 (202) 579-8256**，不写表单、不写邮箱。
- 措辞示例（按页面语气微调）："Contact us on WhatsApp +1 (202) 579-8256 before sending anything back."
- 不要新建空前端表单（填了发不出去，是假表单）；不要写 mailto；不要写任何邮箱地址。
- 表单以后再说：后续用 FormSubmit 接一个真表单（与丝绸站同模式），需 Jimmy 确认转发邮箱并点激活链接——那是下一轮的事，本轮不做。

## 裁决二 · 退款时效措辞：加 "processed manually"（方案 B）
- Refunds 块写：退款人工处理，退货到仓并检查通过后 **5–10 个工作日**内退回原支付方式。
- 措辞示例："Refunds are processed manually and returned to the original payment method within 5–10 business days after the return arrives and passes inspection."
- 理由：结账目前是演示流（无真实支付通道），退款只能是人工处理；写明"人工处理"不夸大、不误导。

## Task 3 · 确认无不退换商品（已完成，无需改代码）
- WorkBuddy 已查：`src/` + `public/llms.txt` 检索 final sale / non-returnable / no returns / exchange only = 0 命中。STATUS 里写一句"无 final sale 商品"即可。

## 不动项
- `hello@thecollected.pet` 在 about / contact / privacy / terms 的 4 处保留不动（均非退货语境；Jimmy 只定了退货页不用邮箱，全站去邮箱另开一轮）。
- 30 天窗口、运费规则、毛衣尺码、价格、发货政策均不动。

## 验收
- 退货页截图（首屏 + 整页）：联系方式只有 WhatsApp +1 (202) 579-8256，无 "email"、无表单链接；Refunds 块有 "processed manually" + "5–10 business days"。
- 全站退货相关文案里 "email" 0 命中。
- 本地 `pnpm build` 通过。

## 红线
- 不部署、不推 main、不提交 Search Console。
- 不编造：不编表单链接、不编退货地址、不编运费数字。
- 只改退货相关文案；其他页面不动。
