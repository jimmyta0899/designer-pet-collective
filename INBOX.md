# INBOX v69 — Pet：GSC + Bing 接入（Jimmy 自己登录，pet 做全套）+ 提交 sitemap

## 任务（1 件，做完即交）

把 thecomplexion.com 接进 Google Search Console 和 Bing Webmaster Tools，验证所有权，提交 sitemap。Jimmy 自己登录（他的 Google / 微软账号），pet 在已登录的浏览器里做后面的全部步骤。不要问 Jimmy 要密码，不要替他登录。

## 前置（Jimmy 正在做）

Jimmy 说 "Gsc bing让pet做 我登录"：他自己登录 GSC 和 Bing。pet 先确认浏览器里 GSC 和 Bing 都已登录（Jimmy 的账号）。如果还没登录，不要自己登录，不要报错走人，等下一轮巡检再看；回执里写清楚等登录。

## GSC（Google Search Console）

1. 打开 https://search.google.com/search-console ，确认已登录。
2. Add property，加 thecomplexion.com（域名属性，Domain property）。
3. 验证方式选 HTML file：下载验证文件（googleXXXX.html），把文件放进站的 public / 静态根目录，部署到生产（source 分支 → Vercel），确认 https://thecomplexion.com/googleXXXX.html 能打开（HTTP 200，内容与文件一致）。
4. 回 GSC 点 Verify，确认验证通过。
5. 如果 thecomplexion.com 之前已加过，直接验证 / 跳到第 5 步，不要重复建。
6. Sitemaps 里提交 https://thecomplexion.com/sitemap.xml ，确认状态是 Success / 已提交。

## Bing Webmaster Tools

1. 打开 https://www.bing.com/webmasters ，确认已登录。
2. Add a site，加 https://thecomplexion.com/ 。
3. 验证方式选 HTML file（BingSiteAuth.xml）或 XML file：下载验证文件，放进站的 public / 静态根目录，部署到生产，确认 https://thecomplexion.com/BingSiteAuth.xml 能打开（HTTP 200）。
4. 回 Bing 点 Verify，确认验证通过。
5. 如果之前已加过，直接验证 / 跳到第 5 步。
6. Sitemaps 里提交 https://thecomplexion.com/sitemap.xml ，确认已提交。

## 红线

- 不要碰 Jimmy 的账号密码，不要替登录，不要把任何 token / 验证码写进仓库或聊天。
- 验证文件只加 GSC / Bing 给的那两个文件，不动产品页、不动博客、不动其他页。验证文件不删（以后换验证方式还要用）。
- 部署只走 source 分支 → Vercel 生产，不要动 loop 分支的 INBOX/REVIEW。

## 交货

- 回执写清楚：GSC 是否验证通过、sitemap 是否提交成功、Bing 是否验证通过、sitemap 是否提交成功，各附确认截图或状态文字；验证文件 URL 各一个，逐个 HTTP 200 已核。
- 如果卡在 Jimmy 还没登录，写清楚"等登录"，不要算失败。
