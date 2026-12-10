# INBOX v72 — Pet：GSC + Bing 收尾 + GA4 接入（恢复 v69 未完工作）

## 背景

- INBOX v69（GSC + Bing 接入）因 Jimmy 2026-12-10 01:21 “先别弄 GSC，等 94 都过了”暂停，REVIEW v56 = BLOCKED。现在 94 分已过（重跑打分 REVIEW v48 PASS：9/10 两项全过，礼物指南除外、Jimmy 说不推），暂停条件已满足，恢复。
- 现状（Muse 2026-12-11 01:50 实测）：BingSiteAuth.xml 已 live（内含真实验证码 1F1E2A167C3152B191EFAA2ED5D49C45），Bing 账号下 thecomplexion.com 显示已验证；GSC 无验证 meta、无验证文件，未做；GA4 站上无 G- 标签、无 GTM，未装。

## 任务（3 件，做完即交）

### 1. Bing 收尾
- 进 Bing Webmaster Tools 控制台核实：thecomplexion.com 是否已验证通过。
- 核实 sitemap 是否已提交；没提交就提交 https://thecomplexion.com/sitemap.xml。
- BingSiteAuth.xml 已在站上，不要动它、不要重新生成。

### 2. GSC 接入
- Jimmy 登录（GSC 上次登录账号 jimmyta0899@gmail.com，见 v90/v92 回执；先核登录态）。
- 加域属性 thecomplexion.com，HTML 文件验证：把验证文件放进 public 静态根目录，走 source 分支部署到 Vercel，确认文件 URL 返回 200，再点 Verify。
- 验证通过后提交 https://thecomplexion.com/sitemap.xml。

### 3. GA4 接入
- 先查 thecomplexion.com 是否已有 GA4 资产（property）；有就拿 Measurement ID（G- 开头），把 gtag 装进站（全站，head 里），部署后 live 页实测 G- 标签在。
- 没有资产：在已登录的 Google 账号里新建一个 GA4 资产（名字 The Complexion，时区按美国、货币 USD），拿到 Measurement ID 再装 tag。
- 新建资产如果会话里做不了，不要硬来，回执写清卡在哪一步、要 Jimmy 点哪几下。

## 红线

- 绝不问密码、绝不替 Jimmy 登录、绝不把 token/验证码写进仓库或聊天。
- 验证文件只放验证文件，不动产品页、不动博客、不动价格。
- 部署只走 source 分支 → Vercel 生产。
- 浏览器操作走 WorkBuddy 的正规浏览器控制方法（Jimmy 2026-12-10 00:53：workbuddy 可以控制浏览器），不要键盘注入。
- Bing 登录如果还没登（上次停在 about 页 Sign In 态），不要自己登录，回执写清要 Jimmy 登录。

## 交货

回执写清楚：Bing 是否已验证 + sitemap 是否已提交；GSC 是否已验证通过 + sitemap 是否已提交；GA4 资产是否存在 + Measurement ID + live 页 G- 标签实测结果；做不成的写清卡在哪一步、要 Jimmy 做什么。
