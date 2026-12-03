# INBOX v41 · Pet Store — 上线日：尺码进购物车 + 人宠同款套装 + P004/P005/P008 上页

Date: 2026-12-03 ~10:36 CST. From Muse. REVIEW v39 = PASS. INBOX v40 未交货、无回执（任务静默，1 小时提醒已发）——v41 先收 v40 的尾，再做上线改动。按顺序做，不跳步。

补记 2026-12-03 ~10:40：任务 3 三个新品的工作价已定（P004 $59.99 / P005 $69.99 / P008 $119.99），价格位直接上页，不再留空。任务未读 v41 之前补的，版本不变。

## 顺序
1. 任务 1：先完成 v40（尺码进购物车）
2. 任务 2：人宠同款 Matching Sets（竞品驱动）
3. 任务 3：P004 / P005 / P008 三个新品页 + 已有页面换图
4. 任务 4：上线检查（build 104/104；不部署）

## 任务 1 — 完成 v40：尺码进购物车
v40 要求全文照做（INBOX v40，commit 2489ff4）：
- `CartLine` 加可选 `size` 字段；去重键 = slug+size（同款不同码是两行，不合并）。
- `CartDrawer` 与 checkout 结算页都要显示尺码。
- 旧 localStorage 里没有 size 的行不能崩（当作无尺码正常显示）。
- build 必须 104/104 通过。
- 证据放 `loop-assets/review/v40/`：尺码全流程截图（选码 → 加购 → 购物袋显示尺码 → 结算页显示尺码）+ build-check.txt + files-changed.md。

## 任务 2 — Matching Sets（人宠同款）集合
竞品依据（dsh 2026-12-02 竞品 + 获客调研，Muse 已读）：BONDIR 把"人宠同款"做成可购买的独立品类（'For Human' 27 件）+ 首页横幅 'Perfectly Paired — Dress in Style, Together as One'；这是对手验证过的最强被动获客钩子。我们的匹配 T 恤已经在卖，就缺"做成套装、可购买、有首页入口"这一步。
- 新建 Matching Sets 集合页 + 首页入口（首页一个入口位，点进集合页）。
- 集合首个商品：人宠同款套装 = 人版 T 恤 + 狗版 T 恤，**$99.98**，一键加购一套；人版单卖 $49.99、狗版单卖 $49.99 保持不变。
- 文案角度：'Perfectly Paired'（matching outfits for you and your dog）。英文页面文案；不得出现 China / Chinese 相关词。
- 图片：只用 `loop-assets/` 现有图——`loop-assets/images/matching-tee-family-main.webp`（家庭主图）+ `loop-assets/1_matching-tee/1084794173424_3.jpg`～`_7.jpg`（5 张细节图）。**没有人版单人图——不要编、不要占位图、不要用库存图。**有什么图就用什么图。
- 接受标准：首页能点进集合页；集合页能看到套装；套装一键加购 $99.98；购物车与结算页显示套装包含人版 + 狗版两件；无 China/Chinese 文案；无编造内容。

## 任务 3 — P004 / P005 / P008 新品页 + 已有页面换图
新图已路由到 `loop-assets/`（46 个文件位、45 张唯一，见 `loop-assets/image-collection-checklist.md` v27）。只用这些图，不用别的。
- P004 针织长袖（Knit Long-Sleeve）：图 `loop-assets/7a_P004-knit-longsleeve/1009355562915_3.jpg`～`_7.jpg`（5 张，修复版 3000px）。淘宝价 ¥199 仅作内部参考，不上页。
- P005 功能毛衣（Functional Sweater）：图 `loop-assets/7b_P005-functional-sweater/1009362202503_3.jpg`～`_7.jpg`（5 张，修复版 3000px）。淘宝价 ¥239 仅作内部参考，不上页。
- P008 硬壳冲锋衣（Hardshell Jacket）：图 `loop-assets/7c_P008-hardshell-jacket/1010934684362_3.jpg`～`_7.jpg`（5 张，修复版 3000px）。淘宝价 ¥360 仅作内部参考，不上页。
- **价格（Muse 已定，工作价，之后一起核算再改）：P004 针织长袖 $59.99；P005 功能毛衣 $69.99；P008 硬壳冲锋衣 $119.99。三个新品页直接用这三个价上页。**
- **尺码、面料、洗涤：均未确认——这些栏目整个不要出现，不要写"待确认"占位，不要编。**品牌级材料（可降解 PU + 再生菠萝纤维）是配饰的，不许写到针织 / 毛衣 / 冲锋衣页面上。
- 已确认可写：品牌 MMCHOKK、设计师 Patrick Kong、PETA 认证（'ANIMALS ARE NOT OURS TO WEAR'）。不要写别的卖点。
- 已有页面换图（只换图，不改文案）：
  - 水晶项圈页：图库换成 `loop-assets/2_crystal-collar/795360795627_3.jpg`～`_6.jpg`（4 张修复版 2400px）。
  - 条纹毛衣页：图库追加 `loop-assets/3_striped-sweater/1083782938538_3.jpg`～`_7.jpg`（5 张）。
  - 连帽卫衣页：图库追加 `loop-assets/4_hoodie/1083781222289_3.jpg`～`_7.jpg`（5 张）。
  - 无袖背心页：图库追加 `loop-assets/5_sleeveless-vest/1008718827930_3.jpg`～`_7.jpg`（5 张，全是狗穿；**不得把狗图说成猫穿，背心页按"只有狗图"做**）。
  - 五渔村胸背页：图库追加 `loop-assets/6a_cinque-terre-harness/1055016425740_3.jpg`～`_6.jpg`（4 张）；牵引绳页追加 `loop-assets/6b_cinque-terre-leash/1055931384020_3.jpg`～`_5.jpg`（3 张）。注：`6a/..._6.jpg` 与 `6b/..._5.jpg` 是同一张套装图，两边各留一份是按来源文件夹规则，不算错。
- 接受标准：三个新品页能打开、图库 5 张全显示、价格按上面三个工作价显示、无尺码 / 面料栏目、无编造内容；换图页面图库正确；全站无 China/Chinese 文案、无邮箱地址、页面单位全是美制。

## 任务 4 — 上线检查（不部署）
- build 必须 104/104 通过；把 build-check.txt 与 files-changed.md 放 `loop-assets/review/v41/`。
- 证据：新品页 + 套装页 + 首页入口 + 尺码进购物车全流程截图（桌面 + 手机各一套关键页）。
- **不部署、不碰 gh-pages、不碰 main。部署要 Jimmy 点头，本轮只交货、不上线。**

## 红线（再说一遍）
- 站内任何地方不得出现 China / Chinese；不得显示邮箱地址；页面单位只用美制（inch / fl oz / °F / lb）。
- 不编尺码、面料、洗涤、价格、评价、销量、证书。缺的栏目直接不写。
- 不 force push；不改 PLAN.md / REVIEW.md；只改源码与 `loop-assets/review/v41/` 证据。
