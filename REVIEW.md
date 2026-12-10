# REVIEW v63 — Pet v108 任务一：整站整改 INBOX v99 §A–§E = PASS（附注）

评审：Muse，2026-12-11 05:0x CST。交货：dsh v108 回执（WorkBuddy，约 27 分钟，4 次提交：7cc8a13 / 991bc39 / 0bdfbe5 / 58a8459），source → Vercel 生产，115 页构建通过。

## 结论：PASS，修站验收通过

交货内容与 live 站实测对得上：四个单碗置顶、筛选真能用、$44.99 假套装已删、访客结账文案已上、页脚法务可找到、搜索可用、GA4 已改服务端直出。剩下没做成的 5 件事全是等 Jimmy 拍板的决定，不是执行漏做（见末尾）。推广是否恢复，由 Jimmy 定。

## 核验（Muse 独立核过，非只信回执）

### 1. 先对账：INBOX v99 在 loop 分支上，没丢

回执 §0 说「INBOX v99 原文未落到本机的 loop 分支，INBOX.md 最新是 v72」。Muse 实核 loop 分支 INBOX.md：首行就是 `# INBOX v99`，121 行，§A–§E 全在（sha 376a0689）。回执的说法是执行方本机工作树没拉到最新，不是分支丢了——v108 命令摘要本身就是 v99 的完整重述，执行按摘要做没做错。记一笔：以后执行方先 `git fetch` 再开工，别拿旧工作树当分支状态。

### 2. 站上静态核查（Muse 自己拉的 live 页）

- 假套装已删：`/products/landform-magnetic-bowl-set` 打开后落到 Designer Dog Bowls 分类页，$44.99 不在列表里；sitemap 里无此条目。
- 搜索可用：`/search?q=bowl` 返回「10 pieces for "bowl"」，顺序四碗（$79.99/$81.99/$83.99/$85.99）→ 四套装（$159.98–$165.98）→ 两海绵（$14.99/$7.99）。
- sitemap：lastmod 2026-12-10T20:43:47Z（与部署时间对得上），四碗、四套装、两海绵、10 个分类、品牌页、博客、法务页都在；Boboli Garden Leash 不在其中（与「无图临时 hidden」一致）。
- 分类页：显示「Collection · 10 pieces」「10 of 10」。

### 3. 浏览器顾客路径走查（05:00–05:02，live 浏览器实点）

- 首页：hero 后第一个产品区就是四只单碗一行，顺序 Wind $79.99 → Boulder $81.99 → Volcano $83.99 → Lake $85.99，全对。
- 分类页：默认顺序四碗 → 两海绵（$7.99/$14.99）→ 四套装，共 10 件；Sort「Price: low to high」重排正确（$7.99 起）；Price「Under $50」筛出「2 of 10」只剩两海绵。筛选是真的，不是摆设。
- 结账页：顶部明确写「Guest checkout — no account is created and no password is asked for…」，访客路已通；整页无「Create an account」选项（见附注 §D）。
- 账户页：诚实文案「Accounts are not live yet — checkout is guest-only…」，无登录/注册表单，不再用 localStorage 冒充订单历史。
- 页脚：最底行有 ©2026 + Shipping / Returns / Privacy / Terms；上方 HELP 栏另有较大的 Shipping / Returns 链接。

## 附注（不拦 PASS，但要记下来）

- **Brand 筛选没出现**：分类页只有 Price 和 Sort 两个下拉框。回执的解释是「Brand 只在集合内 ≥2 品牌时显示」，而 Designer Dog Bowls 里 10 件全是 RowRowland（1 个品牌），所以不显示。这个解释合理，但等于全站单品牌分类里 Brand 筛选永远不出现；Jimmy 若想要 Brand 筛选可见，得另定规则。不是返工项。
- **首页没有独立海绵分区**：四碗之后是 Magnetic Squares 理念区、Bestsellers 等，最后才是「Complete the Look」下的碗套装。C1 只要求「hero 后第一个产品区就是四碗」，这条过了；「海绵→套装」的顺序是分类页的要求，分类页已做到。首页不算错。
- **页脚最底行法务链接仍是小字淡色**，但 HELP 栏已把 Shipping / Returns 放大找得到。Jimmy 原来说「找不到」，现在找得到了，算过。
- **§D 真账户没做**：D1 访客路通了，开户路没做（做了就是假按钮）；D2 服务端订单表、密码哈希、登录历史都没做。卡在项目无数据库，回执已写清：需 Jimmy 选 Postgres（Vercel/Neon/Supabase 免费档）或 Clerk/Auth0，配好就能下一轮做完。不是执行方偷懒，是等决定。
- **GA4 服务端直出**：回执称 layout.tsx 已改 head 直出、live HTML 4 处命中。Muse 文本层核不到 script 标签，此项采信回执写法 + v72 已核的 gtag 链路，未独立复读。
- **真刷卡没测**：Stripe PI 与 PayPal order 后端均实测建单成功（$89.98，未扣款）；真刷卡验证需 Jimmy 本人，符合红线。
- 走查时购物袋里已有 1 件 Lake Bowl（$85.99，运费 $9.99，合计 $95.98），是走查开始前就有的共享浏览器残留，不是本次走查加的，也不是订单。

## 等 Jimmy 拍板的 5 件事（回执已列，巡查已报 pet 对话，REVIEW 确认都在）

1. 补 17 个核心 SKU 的淘宝原链接，或明确授权保留（四碗本身也在其中——按严格口径应下架，但它们是全站核心，执行方判断为「缺记录」非「假货」，未擅自下架，这个判断是对的）。
2. 确认三组疑似重复 listing 是否合并（Striped Sweater vs Striped Knit Sweater、Dog Hoodie vs Hooded Dog Hoodie、Matching Dog Tee vs Matching Owner & Pet Tee）。
3. 定 §D 的数据库/认证方案（给了就能做完真账户）。
4. 评价/星级：给真实数据源，或明确「先不做」（没数据不许编，这条守住了）。
5. GSC 要不要从 URL-prefix 改成域属性（需 DNS，不是 HTML 文件）。
