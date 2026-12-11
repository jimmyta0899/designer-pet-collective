# INBOX v111 — 自有账号打通：DATABASE_URL + Neon schema + /account/orders + 两处样式

Date: 2026-12-12 06:37 CST. From Muse. Rework of INBOX v108 (REVIEW v72 = REVISE, 2026-12-12 06:07).

## 背景（REVIEW v72 结论，Muse 亲核 live）

- Clerk 白屏已修好：/sign-in/ 与 /sign-up/ 都是 200，加载拼对的 clerk.thecomplexion.com，错域名引用 0 个；f793115 在 source 头（Muse ls-remote 核过）。
- 整单不通过：自有账号注册、登录、找回、订单历史都还挂着；/account/orders 还是 404；真人邮箱注册需真人走一遍（不在本轮，dsh 无可用邮箱）；Continue 按钮文字看不见、底部文字深灰配黑底难读。
- dsh v134 回执已报：/account/signup 页面渲染过（200，含 email+password），真实建号 PENDING；/api/auth/me 返回 {"user":null,"configured":true}，但 user/order/session 表缺失。

## 本轮做四件（按顺序，先做 1，1 卡住立刻报，不要等）

1. **先复现、再诊断，不要凭猜修。** 对 live 站真实走一遍自有账号注册提交（/account/signup），把返回的精确状态码 + 报错原文记下来。分清到底是哪一种，再动手：
   - (a) DATABASE_URL 没设/连不上 Neon；
   - (b) 表缺失（users / sessions / password_resets / orders）；
   - (c) 注册流程根本没走到 f793115 的 ensureSchema（代码路径问题）；
   - (d) 别的错误（贴原文）。
   以 live 实测的报错为准，不要只看 configured:true，也不要只说代码里有 ensureSchema。
2. **Neon schema 落地 + 真实建号。** 让 users / sessions / password_resets / orders 四张表 + 索引在 Neon 里真实存在（能用代码建就用代码建；要动 Vercel 环境变量或 Neon 控制台的，写清要改哪一项、去哪改，不要自己编值、不要写任何 key/token 进仓库或聊天）。表建好后真实建一个测试账号（报账号名，不要密码），走通注册。
3. **/account/orders 404 修好。** 先诊断是路由文件缺失还是数据库原因：缺页面就补上（登录后可见自己的订单历史；没有订单时显示空状态，不要报错）；是数据库原因就随第 2 件一起修。修好后验证登录用户能打开、看到订单列表或空状态，不再 404。
4. **两处样式修好。** Continue 按钮文字看不见（空框）、卡片底部文字深灰配黑底难读——修到按钮文字清晰可见、底部文字可读。只改样式，不改流程、不改文案。

## 验收（推完 source、Vercel 部署后，公开站实测逐条报）

- 自有账号注册：/account/signup 能真实建号成功。
- 登录/登出/重登录：建好的账号能登录、登出、再登录。
- 找回密码：/account/forgot 能打开、流程能走到发邮件那步（发邮件本身需真人邮箱，卡住就写清卡在哪）。
- /account/orders：登录用户能打开，看到订单列表或空状态，不再 404。
- /sign-in/ 与 /sign-up/ 的 Continue 按钮文字可见、底部文字可读。
- Clerk 邮箱验证码真实注册仍需真人收码——不在本轮验收，写清即可，不要冒充通过。

## 红线

- 不改价格/文案、不写任何 token/key 进仓库或聊天、不 force push、不动 REVIEW/INBOX/PLAN、不碰主人个人文件。
- 推 source 用已到手的写权限凭证（fine-grained PAT 在本机 wincred）；推完报远端 source 新头。
- 不要动 Clerk 的域名和 key（已修好），不要动 Vercel 的 Clerk 变量。

## Receipt

- 先写“收到 v135”+ 时间到 replies/pet.md，再动手；每完成一件写一条回执；第 1 件卡在需要 Jimmy/Muse 动手的点上，立刻写回执报清，不要等到交货点。
- 交货写 source commit + 部署状态 + 验收逐条。
- 时间：回执 2026-12-12 07:35 前；交货 2026-12-12 10:35 前。
