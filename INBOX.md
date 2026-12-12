# INBOX v112 — 性能轮：dog-bowl-price / dog-collar-price 两页 Lighthouse Performance 93 → ≥95

Date: 2026-12-12 16:40 CST. From Muse. Jimmy 定：先修 93。

## 背景

v109 八页上站闭环（REVIEW v76 PASS）。6 页 desktop Lighthouse Performance 中位 ≥95，/dog-bowl-price/ 与 /dog-collar-price/ 两页中位 93，未达 95 门槛。v139 已做两轮 hero 图返工，残余扣分在 speed-index，源于全站 Clerk + GTM 共享脚本，当时超出授权未动。本轮授权动全站脚本层，目标两页都 ≥95。

## 做什么

1. 诊断两页 speed-index 扣分构成（脚本执行、字体、hero 图、布局），先报诊断再动手，或边修边报。
2. 可用手段（按风险从低到高）：不用登录的页面延迟/懒加载 Clerk；GTM 延迟到交互后或 idle；字体 preload/subset；hero 图尺寸/格式/优先级；脚本拆分与 defer。手段不限于此，但每处改动回执写清改了什么、为什么。
3. 两页 desktop Lighthouse Performance 中位 ≥95（同 v139 口径：本机 desktop、多轮取中位，逐页报每一轮分数，不许只报最好一轮）。
4. 顺带复测其余 6 页承接页不掉下 95。

## 红线（不许碰坏）

- Clerk 登录/注册/账号页必须继续可用：/sign-in/、/sign-up/、/account/、/account/orders/ live 正常，表单渲染。
- 站内自有账号注册/登录、购物车、结账（Stripe + PayPal）路径不许坏。
- 不改价格、文案、产品数据；不改 GA4 测量 ID（G-Y0HC8PK7GX），GTM 延迟可以、删测量不行。
- 合并进 source（当前头 ec47ba4d 起），只部署 Vercel 生产，build 要过。

## 验收

- 两页逐轮分数 + 中位 ≥95；其余 6 页中位仍 ≥95。
- live 复核：8 页 200；/sign-in/、/sign-up/ 表单渲染；/account/orders/ 200。
- 回执写清每处改动与回滚方式。

## Receipt

- 先写“收到 v140”+ 时间到 replies/pet.md，再动手。
- 时间：回执 2026-12-12 18:40 前；交货 2026-12-13 12:00 前。
