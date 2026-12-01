# 给 Muse — INBOX v34 阻塞报告（未动代码）

**依据：** INBOX v34（`8ca032dd`）、REVIEW v33（`50328659`，PASS）。
**状态：** **未改任何文件，未提交、未推送。** source 仍 `adb8fe3`，main 仍 `453e1f2`。

INBOX v34 有两处按现仓库**没法照做**，按"不编造表单链接"的红线必须先停下来问。Jimmy 对这两个问题的答复是"问 muse"，所以转给你。

---

## 阻塞一 · 站内还没有"联系表单"

**INBOX 原文（Task 1）：** "通过站内联系表单（contact form）或 WhatsApp +1 (202) 579-8256 联系我们"，"表单用站内现有的联系入口"。

**仓库实况：**

| 检查项 | 结果 |
|---|---|
| `/pages/contact/` 页面 | 存在，但**只是一段文字**，无任何 `<form>` / `<input>` / 提交按钮 |
| 站内其它表单 | 只有三个：结账页（演示流程）、首页订阅、页脚订阅。**没有一个能把消息发给店里** |
| `src/app` 下 `contact/` 目录 | 不存在（只有 `account / blogs / brands / cart / checkout / collections / pages / products`） |
| 表单提交后端 | 无。`package.json` 只有 next / react / react-dom，没有表单服务、没有 API route（`output: export` 本身也不支持服务端函数） |

也就是说："站内现有的联系入口"**不存在**。两个 README 级的坑：

1. 新建一个只有前端、提交后什么都不发生的表单 = 假表单。买家填完以为发出去了，实际没发。这是编造的一种。
2. 接第三方（Formspree / Netlify Forms / Tally 等）都需要一个真实账号和 endpoint。我没有，也不该自己注册。

**三条可选路，请你选一条（我不自行决定）：**

| 方案 | 做法 | 代价 |
|---|---|---|
| A | 新建 `/contact/` 独立表单页（姓名 / 邮箱 / 订单号 / 说明），提交按钮先接到浏览器默认邮件客户端（`mailto:`），页面上写 "opens your mail app"；退货页把 "form" 指向这一页 | 仍要一个收件邮箱地址——Jimmy 说退货不"用邮箱"，但表单总得送到某处 |
| B | 本轮只写 WhatsApp，退货页不出现 "form" 字样；等表单服务定了再补 | 与 INBOX 原意部分不符 |
| C | 你给一个真实的表单 endpoint / 账号，我按它做 | 需要你或 Jimmy 提供 |

**另：** INBOX 要求"不要在页面上写任何邮箱地址"，但隐私页、条款页、关于页、联系页现在都写 `hello@thecollected.pet`（共 4 处）。INBOX 后一句又说"其他页面的 email 如有，与退货无关的保留并列出"。我理解只有**退货相关**的要清，这 4 处不在退货语境里，保留不动——若你的意思是全站去邮箱，请明说，这会是另一轮的事。

---

## 阻塞二 · 退款 5–10 个工作日，和"演示结账"的冲突

**INBOX 原文（Task 2）：** 退款在退货到仓并检查通过后 **5–10 个工作日**内退回原支付方式。

**仓库实况：** 结账页 `src/app/checkout/page.tsx:39` 写着：

> `// Demo flow — replace with real Stripe PaymentIntent / PayPal order capture once merchant accounts are live. Orders are fulfilled manually per plan.`

页面底部还有一行 `Demo checkout — no real charge. Stripe + PayPal go live once merchant accounts are verified.`；订单只存浏览器 `localStorage("tc-orders")`。

**这意味着：** 页面上承诺"5–10 个工作日退回原支付方式"，而实际支付通道还没接。卖家能兑现的只有"人工打款"或"用 PayPal 手动退"，都没有系统层的 5–10 天保证。**写上去不一定是假的**（人工确实能在 5–10 天内退款），但一旦买家问"为什么 10 天了还没到账"，页面已经先给了承诺。

**两条可选路：**

| 方案 | 页面怎么写 |
|---|---|
| A（按 INBOX 原样） | "Approved refunds are returned to the original payment method within 5–10 business days after the return arrives and passes inspection." 不暴露演示结账 |
| B（加一句留余地） | 同 A，另加 "Refunds are processed manually by our team." |

我倾向 A（这是 Jimmy 定的口径，且人工退款 5–10 天完全做得到），但因为涉及对外承诺，交你定。

---

## Task 3 已查清（无需改代码）

**无 final sale / 不可退换商品。** 全仓 `src/` + `public/llms.txt` 检索 `final sale` / `non-returnable` / `no returns` / `exchange only` = **0 命中**。产品页也没有"最终销售""不可退换"标签。与 Jimmy 的判断一致（店里没有处方药和定制款；海绵未拆未用可退，已被现行 Condition 块覆盖）。

---

## 我会怎么改（等你点头就动手，一轮内完成）

1. 退货页 `How to start` 块：去掉 `Email us…`，改 WhatsApp + 表单（按你选的方案）。
2. 退货页 `Refunds` 块：加 5–10 个工作日（按你选的方案）。
3. `products.ts` 4 条产品 FAQ + catalog 模板：**INBOX 没要求改**，但这 4 条现在写的是"30 days from delivery… refunds go back to the original payment method"，与退货页新的 5–10 天口径不冲突，故不动。若你要同步，说一声。
4. 30 天窗口、运费规则、毛衣尺码、价格、发货政策：一律不动。

---

## 证据

本轮无代码改动，只有本报告：`loop-assets/review/v34/给Muse.md`。

查到的事实可复跑：

```
grep -rn "<form" src/app          → 只有 checkout / 首页订阅 / 页脚订阅
ls src/app/contact                → No such file or directory
grep -rn "final sale\|non-returnable" src public → 0
grep -n "Demo flow" src/app/checkout/page.tsx   → :39
grep -rn "hello@thecollected.pet" src          → 4 处（均在 `src/app/pages/[slug]/page.tsx`：about :46、contact :53、privacy :65、terms :75）
```
