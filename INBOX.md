# INBOX v64 — Pet：结账页加 WhatsApp 求助链接

## 任务（1 件，做完即交）

在结账页 `/checkout/` 加一行 WhatsApp 求助链接。

- 文案（Jimmy 原话，照写）：**Having problem with your payment? Talk to us**
- 链接：`https://wa.me/12025798256`（WhatsApp +1 (202) 579-8256，站上唯一联系方式），新标签页打开。
- 位置：结账页支付区域下方、PAY 按钮附近，一眼能看到；不得遮挡 Stripe / PayPal 表单和 PAY 按钮；手机和桌面都要正常。
- 只加这一行，不动其他任何东西。

## 铁律

- 英文 only，不加任何中文；不加邮箱；不改价格、运费、退换政策。
- **绝不动结账英文修复**：Stripe Elements `locale: "en"`、PayPal SDK `locale=en_US`（提交 e9406f25）原样保留。
- 不动其他页面；不改任何现有结账逻辑。

## 执行

- 在 `source` 分支改代码，本地 `npm ci` + `npm run build` 必须通过，部署到生产。
- 交货：source 提交号 + 生产部署 ID + STATUS 回执；并说明在真浏览器里核过结账页能看到这行、链接能点开 WhatsApp。

## 现状锚点

- 生产在 `source` 3d4bb915，Vercel 已 READY；主域名 thecomplexion.com 已切到 Vercel，HTTPS 正常（2026-12-08 12:21 核过）。
- 结账英文已于 2026-12-08 12:22 在中文浏览器里实测全英文通过。
