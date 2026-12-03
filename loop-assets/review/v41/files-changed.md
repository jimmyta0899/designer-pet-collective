# INBOX v41 — 上线日改动清单

分支 `source`：`edef379` → 本轮提交　｜　构建：**106/106**（原 104 + 集合页 + 套装页）

---

## 任务 1 · 尺码进购物车（v40 收尾）

| 文件 | 改动 |
|---|---|
| `src/components/CartProvider.tsx` | `CartLine` 加 `size?`；导出 `lineKey()`；`add(slug, qty, size?)`；`setQty`/`remove` 改按复合键；旧 localStorage 数据过滤 |
| `src/components/PurchaseArea.tsx` | 加购时传 `size` |
| `src/components/CartDrawer.tsx` | 显示 `Size XL`，改用 `lineKey` |
| `src/app/cart/page.tsx` | 同上 |
| `src/app/checkout/page.tsx` | 订单摘要显示尺码 |

去重键 `${slug}::${size ?? ""}`：同款不同码两行，同款同码合并，无尺码产品键为 `slug::`（行为与改动前一致）。

**旧数据兼容**：`[{slug, qty}]` 无 size 的行照常渲染、不显示尺码行；非数组或字段缺失的垃圾行被过滤，不炸。

---

## 任务 2 · Matching Sets

| 文件 | 改动 |
|---|---|
| `src/lib/site.ts` | 新增集合 `matching-sets`（Matching Sets / Perfectly paired…） |
| `src/lib/products.ts` | 新增产品 `perfectly-paired-set`（$99.98，`bundle` 指向人版 + 狗版） |
| `src/app/page.tsx` | 首页新增 Perfectly Paired 横幅，点进集合页 |
| `src/lib/catalog.ts` | 人版 T 恤首图改为家庭图（原为狗图）、加入 `matching-sets` 集合 |

**一键加购**：`PurchaseArea` 检测到 `product.bundle` 时循环 `add()`，购物袋得到**两条独立行**，可分别改数量或删除 —— 这是验收要求的"显示套装包含人版 + 狗版两件"。

实测：点一次 ADD TO BAG → `Matching Owner & Pet Tee $49.99` + `Matching Dog Tee $49.99`，小计 **$99.98**；结算页同样两行、PAY $99.98。

**图片**（只用 `loop-assets/` 现有）：`matching-tee-family-main.webp` + `1_matching-tee` 的 5 张细节图。没有单人版人图，所以人版商品页首图也用家庭图 —— 未编、未占位。

---

## 任务 3 · P004 / P005 / P008 + 已有页面换图

### 三个新品

| 编号 | slug | 价格 | 图库 |
|---|---|---|---|
| P004 | `ribbed-knit-long-sleeve` | **$59.99** | 5 张细节 + 1 主图 |
| P005 | `technical-wool-sweater` | **$69.99** | 5 张细节 + 1 主图 |
| P008 | `alpine-shell-jacket` | **$119.99** | 5 张细节 + 1 主图 |

三个页面已确认：**无尺码选择器、无尺码表、无面料栏、无洗涤栏、无 TBC 占位**。卖点只写已确认的：品类描述 + （Patrick Kong 设计）+ （PETA 认证）。品牌级材料（可降解 PU / 再生菠萝纤维）**未**写入针织 / 毛衣 / 冲锋衣页。

### 换图

| 页面 | 操作 | 结果 |
|---|---|---|
| `european-crystal-dog-collar` | 替换 | 4 张（795360795627_3~6） |
| `striped-dog-sweater` | 追加 | 7 张（原 2 + 5） |
| `dog-hoodie` | 追加 | 6 张（原 1 + 5） |
| `sleeveless-motion-vest` | 追加 | 6 张（原 1 + 5，**全是狗图，未称猫穿**） |
| `cinque-terre-dog-harness` | 追加 | 7 张（原 3 + 4） |
| `cinque-terre-leash` | 追加 | 4 张（原 1 + 3） |

---

## 推送前自查发现并修掉的 4 个问题

这 4 个都不是 INBOX 点名要改的，但不修就过不了验收，或会带着错误上线：

**1. `resolveLine` 查错了数据源（阻断任务 2）**
`CartProvider` 用的是 `PRODUCTS`，而站点实际卖的是 `ALL_PRODUCTS`（含 45 个 catalog SKU）。套装里的人版来自 catalog → 加购后那行解析不出来、直接从购物袋消失，只剩狗版 $49.99。同理，15 个 catalog SKU（bucket-bag、banana-bag-black…）加购后购物袋空白、小计 $0.00。
→ 改用 `ALL_PRODUCTS`。

**2. 产品页图库截断到 4 张**
`product.images.slice(1, 4)` 只渲染 3 张缩略图。INBOX 要求"新品页图库 5 张全显示"，实际只显示 3 张。
→ 改为 `slice(1)`，全部渲染。（同时让毛衣 7 张、胸背 7 张等也完整显示。）

**3. 集合页把慢食碗文章硬编码在所有集合上**
`collections/[slug]/page.tsx` 里，第一个商品后面无条件插入一段 "Structure, not gimmicks / A slow feeder works because…"。新建的 Matching Sets 页因此会挂着一段讲慢食碗的编辑笔记。
→ 加 `slug === "slow-feeder-bowls"` 条件。

**4. 套装色名与图片不符（我自己写错的）**
初版按狗版单图写了 `Off-white with blue trim`，但家庭主图是**浅蓝＋红色 Ciao Ciao Ciao 印花**（取色 `#7AB6EB`）。
→ 色名改 `Light blue with red print`，copy 与 alt 一并按图重写。同时把狗版页那句 "nothing verified for a human version yet" 改掉 —— 套装上线后这句话已经不成立。

---

## 边界

- `main` 仍 `453e1f2`，未部署、未碰 gh-pages、未提交 Search Console
- 未改 PLAN.md / REVIEW.md / INBOX.md
- 未 force push
