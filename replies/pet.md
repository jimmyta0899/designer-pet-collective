# 回执 · pet command v25

时间：2026-12-04 12:34 EST
状态：**已收到 pet command v25 §4**；圣诞周满赠三档已改完、构建通过、截图完成。
边界：**未部署、未推 main、未 force-push、未改价格、未用竞品素材、未写替换装价值、未承诺圣诞前到货。**

---

## §4 圣诞周满赠（12/5–12/11，三档全做）

### 改了哪些页

| 页面 | 文件 | 改动 |
|---|---|---|
| 首页 `/` | `src/app/page.tsx` + 新增 `HolidayBanner` / `HolidayGifts` | 顶部公告栏；hero 下方三档满赠说明区 |
| 购物袋 `/cart/` | `src/app/cart/page.tsx` | 袋内满赠面板：三档、当前订单可获赠档位、规则、礼盒/贺卡、送达口径 |
| 购物车抽屉（全站） | `src/components/CartDrawer.tsx` | 礼盒 + 手写贺卡 + 三档/日期一行提示 |
| 全部产品页 `/products/*` | `src/components/PurchaseArea.tsx` | 购买区加礼盒/贺卡 + 三档 + 送达口径 |
| 结账页 `/checkout/` | `src/app/checkout/page.tsx` | 新增「手写贺卡留言（免费）」输入框；加圣诞送达口径 |
| 礼物指南 `/pages/gift-guide/`（新页） | `src/app/pages/gift-guide/page.tsx` | 五类人设文字版 + 满赠说明 + 入口 |
| 页脚 | `src/components/Footer.tsx` | 增加 Gift Guide 链接 |
| sitemap | `src/app/sitemap.ts` | 加入 `gift-guide` |
| 文案常量 | 新增 `src/lib/holiday.ts` | 三档门槛/礼物/价值/规则/礼盒/送达的唯一来源 |

`git`：source **`ce7ccd1`**（父 `bba0ffc`）。11 个文件，+286/−3。价格文件 `src/lib/products.ts` **未改**。

### 每页文案原文

#### 1. 首页公告栏（HolidayBanner）

```
CHRISTMAS WEEK · DECEMBER 5–11 — FREE GIFT AT $89, $139 AND $189. ONE PER ORDER.
GIFT GUIDE
```

#### 2. 首页满赠说明区（HolidayGifts）

```
CHRISTMAS WEEK · DECEMBER 5–11

A free gift, at three levels.

Spend $89, $139 or $189 and the gift grows with the order. One per order — at the highest level you reach.

Spend $89
RowRowland sponge
One wool-felt sponge — the same one we sell on its own.
GIFT VALUE $14.99

Spend $139
A replacement bowl
Choose PP, silicone or stainless steel to match the bowl in your order.

Spend $189
European Crystal Collar
Hand-set European crystal, from the MMCHOKK line.
GIFT VALUE $79.99

One gift per order, at the highest tier you reach. Tiers do not stack — a $189 order gets the crystal collar, not all three.

Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.

Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.

See the gift guide →
```

> 门槛全部写整美元 $89 / $139 / $189，没有 `.99`。替换装档**不写价值**。海绵 $14.99、水晶项圈 $79.99 与售价一致。

#### 3. 购物袋 `/cart/` 满赠面板（有商品时显示）

```
CHRISTMAS WEEK · DECEMBER 5–11

Gifts with your order

Your order qualifies for European Crystal Collar — value $79.99.   ← 按袋内小计动态显示；未达 $89 时显示 “Spend $X.XX more to reach the first gift — $89.”

$89    RowRowland sponge · value $14.99
$139   A replacement bowl
$189   European Crystal Collar · value $79.99

One gift per order, at the highest tier you reach. Tiers do not stack — a $189 order gets the crystal collar, not all three.

Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.

Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.
```

实测购物袋为 `$44.99 × 1 + $79.99 × 2 = $204.97`，面板显示 `Your order qualifies for European Crystal Collar — value $79.99.`（最高档、不叠加）。

#### 4. 购物车抽屉（全站）

```
Gift box + handwritten card included. Christmas gifts at $89 / $139 / $189, Dec 5–11.
Shipping and taxes calculated at checkout.
```

#### 5. 产品页购买区（所有产品页）

```
Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.

Christmas Week · December 5–11: a free gift at $89, $139 and $189, one per order. Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.
```

#### 6. 结账页 `/checkout/`

```
Handwritten card message (free)
[What should we write on the card?]
Christmas Week orders are gift-boxed with the price left off. Leave this blank if you'd rather write the card yourself.
```

送达口径（提交按钮上方）：

```
Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.
```

留言会随订单写入本地 `tc-orders` 的 `giftNote` 字段（demo 结账，无真实扣款）。

#### 7. 礼物指南 `/pages/gift-guide/`

```
CHRISTMAS WEEK · DECEMBER 5–11

The Christmas Gift Guide

Five kinds of pet, five places to start. Pick the personality — then the piece.

The playful one
Turns every walk into a game and every new outfit into a costume change.
Perfectly Paired Set — $99.98

The pampered one
Already has a bed in every room. Give the one thing they don't have.
European Crystal Collar — $79.99

The comfort-seeker
Happiest curled up somewhere warm, in no hurry to move.
Striped Sweater — $59.99
Dog Hoodie — $59.99

The foodie
Lives for the sound of the bowl. Dinner is the best part of the day.
Wind Erosion Bowl — $44.99
Volcano Bowl — $44.99
Lake Slow-Feeder Plate — $49.99
Magnetic Combo Set — $44.99

The walk-lover
Knows the route better than you do, and expects to be seen on it.
Cinque Terre Harness — $64.99
European Crystal Collar — $79.99

Gifts with your order
Spend $89, $139 or $189 during December 5–11 and we add a free gift: a RowRowland sponge (value $14.99), a replacement bowl, or the European Crystal Collar (value $79.99).
One gift per order, at the highest tier you reach. Tiers do not stack — a $189 order gets the crystal collar, not all three.
Christmas Week orders ship in a gift box with the price left off, and a handwritten card is included free. Leave your message at checkout.
Delivery usually takes 2–4 weeks. Order by December 11 for the best chance of arrival before Christmas — we can't guarantee Christmas delivery.

SHOP THE BOWLS / SHOP THE FASHION / Back to the store →
```

图文后补：本版按指令先上纯文字版，没有人设配图。

### 截图（一 claim 一张，均在 `loop-assets/review/v25/`）

| # | 截图 | 对应 claim |
|---|---|---|
| 1 | `v25-1-home-banner.png` | 首页公告栏三档 + 12/5–11 |
| 2 | `v25-2-home-gift-tiers.png` | 三档 + 海绵/项圈价值 + 替换装无价值 + 不叠加规则 + 礼盒贺卡 + 送达 |
| 3 | `v25-3-cart-gift-panel.png` | 购物袋满赠面板 + $204.97 命中最高档 |
| 4 | `v25-4-product-gift-note.png` | 产品页礼盒/贺卡 + 三档 + 送达 |
| 5 | `v25-5-checkout-card-field.png` | 结账页免费手写贺卡留言框 |
| 6 | `v25-6-gift-guide.png` | 礼物指南五类人设完整页 |
| 7 | `v25-7-delivery-copy.png` | 2–4 周 / 12/11 前下单 / 不保证圣诞前到 |

### 校验

- `npm run build`：exit 0，**102/102** 静态页，TypeScript 通过，0 报错。
- Playwright 390×844：banner 命中 1；首页三档文案全命中；购物袋 $204.97 显示最高档；产品页礼盒/贺卡文案命中；结账留言框存在；礼物指南 5 个人设 + `gifts with your order` 全在；`pageerror` = 0。
- 横向溢出：`/`、`/cart/`、`/checkout/`、产品页 `scrollWidth = innerWidth = 390`，无横向滚动。
- 未改任何价格；未使用 Silwy 或任何竞品素材。

---

## §1 INBOX v44 盯守

- 远端 `origin/loop` 仍 **`fda33e1`**（`git ls-remote` 实测），v44 七项**仍无新交付**；24h 节点已过。
- 远端 `origin/source` 仍 `71afd7e`，`origin/main` 仍 `c85d2fbd`。
- 本地 v44 交付提交 `df53d75` 仍在 loop，仍未推上（此前 403；本轮复测为凭证缺失，见文末）；本轮未重试部署 v43、未重写 v44。
- 有新交付会立即上报。

---

## 待定 / 需要回话

1. **重试 push**：source `ce7ccd1` 与 loop `5a9a865` 均未推远端。实测（12:36 EST）返回：
   `fatal: could not read Username for 'https://github.com': terminal prompts disabled`（exit 128）。
   本机已无可用的 GitHub 凭证；新 PAT 未删，等可用凭证或代推环境。
2. **上线**：按常驻规则本轮只改 source，未部署 main；如要今天把 §4 放上线，需要 Jimmy 明确批准部署 + 可用部署凭证。
3. 三档规则（最高一档、不叠加）按 Muse 暂定文案上线，Jimmy 若有新口径再改。
