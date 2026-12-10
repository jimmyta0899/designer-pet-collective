# INBOX v96 — Pet：修商店（单碗上架 + 筛选可用 + 空分类下掉 + 品牌页轮播/视频），最高优先级

## 背景

- Jimmy 2026-12-11 03:44–03:50 实测：主分类 Designer Dog Bowls 里只有套装，四个单碗不在里面；筛选条点不了；Keep looking 有空分类；RowRowland 品牌页轮播图裁半、开箱视频循环。推广已停，修好并通过验收前不推广。
- 根因（Muse 2026-12-11 03:47–03:50 核对 source 分支 HEAD 1f2b36a）：
  1. 四个单碗的 collections：wind-erosion 只有 designer-cat-bowls + magnetic-modular-bowls；giant-rock、volcano 是空数组；lake 只有 slow-feeder-bowls。四个套装都在 designer-dog-bowls。所以 /collections/designer-dog-bowls 的商品是套装在前、单碗不在。
  2. collections/[slug]/page.tsx 的筛选条（Brand / Dog-Cat / Price / Sort）是纯 span，无任何处理函数。
  3. site.ts COLLECTIONS 里 pet-jewelry 没有任何产品；designer-cat-bowls、magnetic-modular-bowls 被产品引用但不在 COLLECTIONS 里。
  4. 品牌页 ManifestoCarousel（GALLERY.manifesto）裁图切字；UsageFilm（How to use · 91 sec）是开箱内容且循环播。
- 本单最高优先级，先于其他所有任务。v72 的 GSC/Bing/GA4 任务（下文 §B）继续做，不丢。v95（短片 v8）已 REVIEW v60 PASS 关闭；v8 英文重剪走 dsh 命令 v102/v103，不在本 INBOX 里。

## §A 任务（修商店，做完即交）

### A1. 单碗进主分类、排最前面
- 四个单碗（wind-erosion-slow-feeder-dog-bowl、giant-rock-cat-bowl、volcano-dog-bowl、lake-slow-feeder-cat-bowl）全部加入 designer-dog-bowls，且在该分类里排最前面：四个碗 → 海绵 → 套装最后。套装继续卖，但不排前面。
- giant-rock、volcano 的空 collections 一并补上（同时进 slow-feeder-bowls 等合适分类）。
- wind-erosion 的 designer-cat-bowls、magnetic-modular-bowls 两个引用要么建分类、要么去掉——不许留引用了不存在分类的产品。

### A2. 筛选条要么能用、要么拿掉
- Brand / Dog-Cat / Price / Sort 每个都必须真的能筛、能排；做不出的按钮就删掉。不许留点不了的摆设。

### A3. 空分类下掉
- 任何没有产品的分类不得出现在 Keep looking、页脚、导航里；pet-jewelry 在有产品前不许出现。每个被链接到的分类页必须有 ≥1 个在售产品。

### A4. 品牌页
- ManifestoCarousel 的图不许裁半、文字不许切掉、不许出现纯色空块；修不好就先拿掉这个轮播。
- UsageFilm 的循环开箱拿掉（先拿掉，不用等新片子）；真正的使用演示片以后再说。页面上不许留自动循环的开箱视频。

### A5. 全站买家走查（交货前必须做）
- 按顾客路径走一遍：首页 → Shop the Collection → 四个碗在最前面 → 点卡片进产品页 → 加购 → 结账页能走到付款。
- 每个分类页、每个 Keep looking 链接、页脚每个链接都点一遍，全都必须到达有内容的真页面；筛选每个都试一遍。
- 回执写清：每个链接点的结果、每个筛选试的结果、四个碗的产品页 + 加购是否通。

### A6. 部署红线
- 只走 source 分支 → Vercel 生产；build 必须通过；不改价格、不改文案、不改结账逻辑；不改已验证的支付配置。

## §B 承接 v72（GSC + Bing 收尾 + GA4 接入，继续做）

### B1. Bing 收尾
- 进 Bing Webmaster Tools 控制台核实：thecomplexion.com 是否已验证通过。
- 核实 sitemap 是否已提交；没提交就提交 https://thecomplexion.com/sitemap.xml。
- BingSiteAuth.xml 已在站上，不要动它、不要重新生成。

### B2. GSC 接入
- Jimmy 登录（GSC 上次登录账号 jimmyta0899@gmail.com，见 v90/v92 回执；先核登录态）。
- 加域属性 thecomplexion.com，HTML 文件验证：把验证文件放进 public 静态根目录，走 source 分支部署到 Vercel，确认文件 URL 返回 200，再点 Verify。
- 验证通过后提交 https://thecomplexion.com/sitemap.xml。

### B3. GA4 接入
- 先查 thecomplexion.com 是否已有 GA4 资产（property）；有就拿 Measurement ID（G- 开头），把 gtag 装进站（全站，head 里），部署后 live 页实测 G- 标签在。
- 没有资产：在已登录的 Google 账号里新建一个 GA4 资产（名字 The Complexion，时区按美国、货币 USD），拿到 Measurement ID 再装 tag。
- 新建资产如果会话里做不了，不要硬来，回执写清卡在哪一步、要 Jimmy 点哪几下。

### §B 红线
- 绝不问密码、绝不替 Jimmy 登录、绝不把 token/验证码写进仓库或聊天。
- 验证文件只放验证文件，不动产品页、不动博客、不动价格。
- 部署只走 source 分支 → Vercel 生产。
- 浏览器操作走 WorkBuddy 的正规浏览器控制方法（Jimmy 2026-12-10 00:53：workbuddy 可以控制浏览器），不要键盘注入。
- Bing 登录如果还没登（上次停在 about 页 Sign In 态），不要自己登录，回执写清要 Jimmy 登录。

## 交货

回执写清楚：§A 每条的改动 + 走查结果（每个链接、每个筛选、四个碗加购）；§B 三项（Bing 是否已验证 + sitemap 是否已提交；GSC 是否已验证通过 + sitemap 是否已提交；GA4 资产是否存在 + Measurement ID + live 页 G- 标签实测结果）；做不成的写清卡在哪一步、要 Jimmy 做什么。
