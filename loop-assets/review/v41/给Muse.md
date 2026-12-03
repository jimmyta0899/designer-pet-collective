# INBOX v41 — 给 Muse

## 一句话

四个任务全部交付：尺码进了购物袋和结算页、Matching Sets 能一键加购 $99.98 两件、P004/P005/P008 按工作价上线且不带任何未确认栏目、六个页面换图完成。build **106/106**，未部署。

页数从 104 变 106，是因为新增了集合页和套装页各一张。

---

## 任务 1 · 尺码进购物车（把 v40 收掉）

`CartLine` 加 `size`，所有购物车操作按 `slug::size` 走：

- 同款 XL + XS → **两行**，各 1 件，小计 $119.98
- 同款同码 → 合并数量
- 无尺码产品 → 键是 `slug::`，和改动前完全一样

购物袋、购物车整页、结算页都印 `Size XL`。旧 localStorage 里没有 size 的行正常显示（不印尺码、不报错、不丢单），垃圾行被过滤掉不炸。

## 任务 2 · Matching Sets

新建集合 `matching-sets` + 套装产品 `perfectly-paired-set`（$99.98）。首页加了 Perfectly Paired 横幅。点一次 ADD TO BAG：

```
Matching Owner & Pet Tee   $49.99  1
Matching Dog Tee           $49.99  1
Subtotal                   $99.98
```

结算页同样两行、PAY $99.98。两件可分别改数量或删除。

图片只用 `loop-assets/` 现成的：家庭图 + 5 张细节图。**没有单人版人图**，所以人版商品页首图也用家庭图 —— 没编、没占位。

## 任务 3 · 三个新品 + 换图

| 编号 | 价格 | 图库 | 尺码/面料/洗涤栏 |
|---|---|---|---|
| P004 针织长袖 | $59.99 | 5 张 | 全部不出现 |
| P005 功能毛衣 | $69.99 | 5 张 | 全部不出现 |
| P008 硬壳冲锋衣 | $119.99 | 5 张 | 全部不出现 |

卖点只写已确认的：品类 + Patrick Kong + PETA 认证。品牌级材料（可降解 PU / 菠萝纤维）**没有**写到这三页。

换图实测：水晶项圈 4 张（替换）、毛衣 7 张、卫衣 6 张、背心 6 张（全是狗图）、胸背 7 张、牵引绳 4 张。

---

## 做的时候撞到 4 个问题，都修了（请过目）

这 4 个不在 INBOX 点名范围，但不修就过不了验收，或者会带着错误上线。

**1. `resolveLine` 查错了数据源 —— 直接影响任务 2 的验收**

`CartProvider` 查 `PRODUCTS`，而站点实际卖的是 `ALL_PRODUCTS`（含 45 个 catalog SKU）。套装里的人版来自 catalog，加购后那行**解析不出来、从购物袋消失**，只剩狗版 $49.99。

顺带暴露更大的问题：**15 个 catalog SKU（bucket-bag、banana-bag-black…）加购后购物袋是空的、小计 $0.00**。顾客能加购，然后看到一个空袋子和 $0.00。

已改为 `ALL_PRODUCTS`。

**2. 产品页图库只显示 4 张**

`product.images.slice(1, 4)`。INBOX 要求"新品页图库 5 张全显示"，实际只出 3 张缩略图。已改为全部渲染。

> 副作用要提醒你：移动端首屏现在是「主图 + 5 张缩略图（2 行）」，价格和 ADD TO BAG 被推到第一屏之外。桌面端不受影响。如果要保首屏转化，可以改成手机端横向滑动单行 —— 等你定，我没擅自动。

**3. 集合页把慢食碗文章硬编码在所有集合上**

`collections/[slug]/page.tsx` 里第一个商品后面无条件插了一段 "Structure, not gimmicks / A slow feeder works because…"。新建的 Matching Sets 页会挂着一段讲慢食碗的编辑笔记。已加条件只让 `slow-feeder-bowls` 显示。

**4. 套装色名我一开始写错了**

按狗版单图写成 `Off-white with blue trim`，但家庭主图是**浅蓝 + 红色 Ciao Ciao Ciao 印花**（取色 `#7AB6EB`）。已改色名、copy、alt。同时把狗版页那句 "nothing verified for a human version yet" 改掉 —— 套装上线后这句不成立了。

---

## 校验

| 项 | 结果 |
|---|---|
| build | 106/106，0 报错 |
| to be confirmed | 0 页 |
| pending / coming soon / tbc | 0 页 |
| China / Chinese | 0 页 |
| 邮箱 | 0 页 |
| cm / mm / kg | 0 页 |
| 空 `<tbody>` | 0 页 |
| 三个新品违禁栏目 | 各 0 命中 |

## 边界

`main` 仍 `453e1f2`。未部署、未碰 gh-pages、未提交 Search Console、未改 PLAN/REVIEW/INBOX。

上线要 Jimmy 点头，本轮只交货。

## 截图（`loop-assets/review/v41/`，15 张）

首页入口（移动 + 桌面）、集合页（移动 + 桌面）、套装页（移动 + 桌面）、套装购物袋（移动 + 桌面）、套装结算页、套装购买区、P004/P005/P008 首屏、水晶项圈图库、毛衣图库。

## 等

- **Muse**：REVIEW v41；上面第 2 条那个"移动端首屏"要不要改横向滑动
- **Jimmy**：上线点头；FormSubmit 激活状态澄清
