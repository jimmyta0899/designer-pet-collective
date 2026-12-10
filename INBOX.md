# INBOX v99 — Pet：整改整个网站 + 结账两条路 + 对标高端站逐项补齐，最高优先级

## 背景

- Jimmy 2026-12-11 03:44–04:03 实测整站：主分类 Designer Dog Bowls 里只有套装，四个单碗不在里面；筛选条点不了；Keep looking 有空分类；RowRowland 品牌页轮播图裁半、开箱视频循环；主页只见套装不见单碗、品牌页产品排在最下面；还有一个 $44.99 的 "Magnetic Modular Dog Bowl Set"（1 base + 1 bowl），产品里根本没有这个东西；结账既没有访客结账、也没有开账户结账；页脚的 copyright、Terms、Shipping、Returns 找不到（Muse 04:03 实测：这几页其实都在站上、live 200 有内容——shipping/terms/returns 均 200，页脚也有 © 2026 THE COMPLEXION + Privacy/Terms 链接——但字极小、对比度极低、藏在最底下，顾客根本找不到，等于没有）。推广已停，修好并通过验收前不推广。
- 根因（Muse 2026-12-11 03:47–04:03 核对 source 分支 HEAD 1f2b36a + live 页实测）：
  1. 四个单碗的 collections：wind-erosion 只有 designer-cat-bowls + magnetic-modular-bowls；giant-rock、volcano 是空数组；lake 只有 slow-feeder-bowls。四个套装都在 designer-dog-bowls。所以 /collections/designer-dog-bowls 只有套装在前、单碗不在。
  2. collections/[slug]/page.tsx 的筛选条（Brand / Dog-Cat / Price / Sort）是纯 span，无任何处理函数。
  3. site.ts COLLECTIONS 里 pet-jewelry 没有任何产品；designer-cat-bowls、magnetic-modular-bowls 被产品引用但不在 COLLECTIONS 里。
  4. 品牌页 ManifestoCarousel（GALLERY.manifesto）裁图切字；UsageFilm（How to use · 91 sec）是开箱内容且循环播。
  5. 主页（src/app/page.tsx）没有任何单碗产品区，只有一个 "Better together." 套装区；品牌页（brands/[slug]/page.tsx）的 "The full line" 是最后一节。主产品被放在最下面甚至没有。
  6. products.ts 里 landform-magnetic-bowl-set（"Magnetic Modular Dog Bowl Set"，$44.99，号称 1 base + 1 bowl，taobaoPrice ¥48，collections 空）——这个"套装"没有对应的真实在售产品，Jimmy 确认产品里没有这个东西。
  7. 结账（src/app/checkout/page.tsx、StripeCardForm、PayPalButton）里没有任何 guest / account / create account / sign in / register / password 的字样，只是一个付款表单。Account 页（src/app/account/page.tsx）不是真账户，只是读浏览器 localStorage（"tc-orders"），换浏览器/清缓存订单就没了。
  8. 法务/页脚页存在但找不着：Footer.tsx 第 46 行有 © 年份行、第 49 行有 Privacy/Terms 链接，pages/[slug]/page.tsx 里有 shipping、returns、size-guide、about、contact、privacy、terms 全套内容，live 页 shipping/terms/returns 均 200 有内容。但页脚底栏是 text-xs opacity-50，极小极淡，藏在最底下；Jimmy 实测找不到。等于没有。
- 本单取代 v98，最高优先级，先于其他所有任务。v98 的 §A、§B、§C、§D 全数承接（下文 §A、§B、§C、§D），新增 §E 对标高端站逐项补齐。v95（短片 v8）已 REVIEW v60 PASS 关闭；v8 英文重剪走 dsh 命令 v103/v104/v105/v106，不在本 INBOX 里。

## §A 任务（修商店，承接 v96/v97/v98）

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

## §C 任务（整改整个网站，承接 v97/v98）

### C1. 主产品置顶（产品布局落地）
- 四个单碗是主产品。主页：hero 之后第一个产品区就是四个碗（单碗网格），套装区（Better together）排在碗之后。品牌页 RowRowland：The full line 紧跟 hero/story，提到前面，不许排在最后。任何页面不许只见套装不见单碗。
- 顺序：单碗 → 海绵 → 套装。套装是配角，不许抢主产品的位置。

### C2. 删 $44.99 假套装
- 删掉 landform-magnetic-bowl-set（"Magnetic Modular Dog Bowl Set"，$44.99）：产品页、sitemap、所有引用链接、购物车解析全部清掉。Jimmy 确认产品里没有这个东西。
- 如果自认有真实 ¥48 对应物，回执里贴出淘宝原链接 + 截图证明，列表本身先下掉，等 Jimmy 定——不许留着 $44.99 的"1 base + 1 bowl"继续卖。

### C3. 全站产品核查
- 每个在售产品必须对应一个真实在售品（淘宝原链接 / 品牌来源），回执附全表：产品名 + 价格 + 来源链接。没有真实来源的产品全部下掉。价格、规格只写来源有的，没有的留空、不许编。

### C4. 全站按钮/链接核查
- 首页、品牌页、分类页、产品页、购物车、结账、页脚、顶栏：每个按钮、每个筛选、每个链接都点一遍，必须到达有内容的真页面或真的起作用；点不了的、去空页的，修好或删掉。不许留任何摆设。

### C5. 全站图/版式核查
- 没有裁半的图、没有切掉的文字、没有纯色空块、没有循环播的无用视频。品牌页轮播修不好就拿掉；开箱视频已拿掉（§A4），不许再出现。

### C6. 交货前买家走查（全站）
- 按顾客路径走全站：首页 → 四个碗在最前面 → 点卡片进产品页 → 加购 → 结账能走到付款；品牌页、每个分类页、每个链接都点一遍。回执写清每个点的结果。

## §D 任务（结账：访客 + 开账户，两条路，承接 v98）

### D1. 结账必须有两条路
- 结账页在付款之前明确给出两条路：(1) 访客结账（Continue as guest）：只填邮箱，不建账户，能正常下单付款；(2) 开账户结账（Create an account）：邮箱 + 密码，下单时建账户，订单挂到账户下。
- 两条路平等，访客不许被逼着开账户；开账户也不许藏起来。

### D2. 真账户，不许再用 localStorage 冒充
- 现在的 Account 页只是读浏览器 localStorage（"tc-orders"），换浏览器/清缓存订单就没了，不算账户。改成真账户：服务端订单记录，登录后在 Account 页看到自己的订单历史。
- 老顾客能登录（邮箱 + 密码）看订单。密码要正常处理（哈希存储，不许明文）。
- §D 需要服务端订单 + 账户后端（之前没定的后端范围，现在定：就要这套）。

### D3. 顺序与验证
- §A + §C（商店和整站）先上，§D 跟着上；§D 不许拖着 §A/§C。
- 支付（Stripe/PayPal）两条路都要通。两条路都要走到付款页、账户创建/登录要通；不要真刷卡扣钱，需要真付验证时先报 Jimmy。

## §E 任务（对标高端站，逐项补齐，新增）

### E1. 对标哪些站
- 高端宠物/设计师店：Fable Pets、Wild One、Diggs、Waggo、Susan Lanci、Petco。逐站打开看，不要凭印象写。

### E2. 比什么（按顾客从进站到买完的顺序，一项一项列）
- 页脚/法务：copyright、Terms、Privacy、Shipping、Returns 是怎么放的（位置、字号、显眼程度）；我们已有的这几页（shipping/terms/returns/privacy 全套内容已在站上、live 200）按高端站的标准改到显眼、完整——不是重写一遍，是把藏在最底下小字改成顾客找得到的形式。
- 账户/结账：访客与开账户两条路、登录入口、订单查询是怎么做的（与 §D 对照，缺的补上）。
- 产品页：尺码表、材质、护理、运费说明、评价、保障是怎么放的；我们缺的按真实来源补（没有的留空、不许编）。
- 导航/分类、搜索、帮助/FAQ、信任背书（保障、联系方式、关于我们）——别人有的，我们没有的，一项一项列出来。

### E3. 交货：先列差距表，再逐项补
- 回执先附差距表：对标站名 + 它有的东西 + 我们有没有 + 缺的怎么补（每项一行）。
- 然后按表逐项补上：§A + §C + §D 先上，§E 跟着上；补完按 §A5 + §C6 全站走查一遍，部署到 source → Vercel 生产。
- 红线：只补标准/免费的东西；要花钱的（付费功能/插件/订阅）、要改价格或法务措辞的，先写进回执标出来，等 Jimmy 定，不许擅自加上去；不许编任何没有来源的内容。

## 交货

回执写清楚：§A 每条的改动 + 走查结果；§C 每条的改动 + 产品核查全表（产品名 + 价格 + 来源链接）+ 全站走查结果；§D 两条路各自的验证结果（访客下单通不通、开账户下单通不通、登录后订单历史有没有）；§E 差距表 + 逐项补了什么 + 标出来等 Jimmy 定的项；§B 三项各自状态；做不成的写清卡在哪一步、要 Jimmy 做什么。
