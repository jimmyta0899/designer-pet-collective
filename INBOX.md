# INBOX v35 — Pet Store（FormSubmit 联系表单 + 全站去掉邮箱显示）

## 背景
- INBOX v34（修订版）已关闭（REVIEW v34 PASS）。
- Jimmy 2026-12-02 07:44 定：联系表单"就和 silk 里面的表单一样"——用 FormSubmit，与丝绸站同模式，转发到 info@christopherbu.com（Jimmy 收的邮箱）。
- Jimmy 2026-12-02 07:45 定：**网站上不要显示邮箱**——全站任何页面不得出现邮箱地址。

## Task 1 · 建 FormSubmit 联系表单（与丝绸站同模式）
- 参考丝绸站的做法：一个表单组件，用 FormSubmit AJAX 提交，endpoint 为 `https://formsubmit.co/ajax/info@christopherbu.com`。
- 字段：姓名、邮箱（顾客填自己的邮箱以便回复）、订单号（选填）、事由（退货 / 尺码 / 订单问题 / 其他）、留言。
- 提交后显示成功/失败状态；失败时提示改用 WhatsApp。
- 表单放在联系页（`/pages/contact/`，目前是纯文字页——把表单加进去）和退货页（退货页加一个"或填写表单"的入口，链到联系页表单；不要在退货页重复嵌整张表单）。
- 注意：FormSubmit 首次提交会向 info@christopherbu.com 发激活邮件，需 Jimmy 点激活链接（与丝绸站 2026-12-01 相同）。建好后在 STATUS 里写明"待 Jimmy 点激活链接"，不要自己去点、不要读 Jimmy 的邮箱。

## Task 2 · 全站去掉邮箱显示
- 找出全站所有邮箱地址并去掉，逐处核对：
  1. `hello@thecollected.pet` 的 4 处（`src/app/pages/[slug]/page.tsx`：about :46、contact :53、privacy :65、terms :75）。
  2. size-guide 页 "Still unsure" 块（同文件 :34）：`Email us your pet's measurements and the product you're considering — we'll recommend a size.`——改成 WhatsApp 或链到联系页表单。
  3. shipping 相关文案里的 `Tracking is provided by email`——改成不提邮箱的说法（例如 "Tracking is provided once shipped."）。
  4. 其他任何含 "Email" / "@" 的可见文案。
- 替换方式：改成 WhatsApp +1 (202) 579-8256，和/或链到联系页表单。不要留 "Email ..." 字样，不要留 "hello@..."。
- 检查 `src/` + `public/` 所有文件，确认除表单组件的 endpoint（代码里的 FormSubmit 地址，不对访客显示）外，全站可见文案里无任何邮箱地址。

## 验收
- 联系页截图：表单完整（5 个字段 + 提交按钮）。
- 退货页截图：有表单入口 + WhatsApp，无邮箱。
- about / privacy / terms / size-guide 页截图：无邮箱地址。
- 全站可见文案 `hello@` / `@thecollected.pet` / `Email` / `email` 命中 0（endpoint 代码除外；"Tracking is provided by email" 也已改掉）。
- 本地 `pnpm build` 通过。

## 红线
- 不部署、不推 main、不提交 Search Console。
- 不编造：不编表单 endpoint 以外的地址、不编退货地址、不编运费数字。
- 不要自己激活 FormSubmit（等 Jimmy 点链接）；不要读 Jimmy 的邮箱。
- 30 天窗口、运费规则、毛衣尺码、价格、发货政策均不动。
