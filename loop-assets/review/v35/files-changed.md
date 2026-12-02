# v35 改动文件清单

source：`510dd5b` → 本轮提交。**5 文件（4 改 1 新），+23/−16，另新增 `ContactForm.tsx` 115 行。**

| # | 文件 | 改动 |
|---|---|---|
| 1 | `src/components/ContactForm.tsx` | **新建**。FormSubmit AJAX 表单：姓名 / 联系地址 / 订单号（选填）/ 事由下拉 / 留言，提交后成功态与失败态（失败提示改用 WhatsApp） |
| 2 | `src/app/pages/[slug]/page.tsx` | 引入表单组件；contact 页插入 `<ContactForm />`；退货页 `How to start` 加表单入口；about / contact / privacy / terms / size-guide / shipping 六处文案去邮箱 |
| 3 | `src/app/checkout/page.tsx` | 确认页文案去 "Email" 字样；输入框标签 `Email address` → `Your email` |
| 4 | `src/app/page.tsx` | 首页订阅框 placeholder `Your email address` → `Your email`（+aria-label） |
| 5 | `src/components/Footer.tsx` | 页脚订阅框 placeholder `Email address` → `Your email`（+aria-label） |

## Task 1 · FormSubmit 表单

**endpoint：** `https://formsubmit.co/ajax/info@christopherbu.com`（只在 `ContactForm.tsx` 常量里，不进静态 HTML 正文，产物确认在 JS chunk 中）。

**字段（5 项）：**

| 字段 | 控件 | 必填 |
|---|---|---|
| Name | text | 是 |
| Your contact address | email | 是 |
| Order number (optional) | text | 否 |
| What is it about? | select（Returns / Sizing / An order / Something else） | 是 |
| Message | textarea | 是 |

**提交载荷：** `name / email / order / subject / message` + `_subject: "The Collected — {subject}"`、`_template: "table"`、`_captcha: "false"`。

**位置：** 只在联系页（`/pages/contact/`，锚点 `#form`）嵌整张表单；退货页 `How to start` 只给一句入口，不重复嵌表。

> 提示：本组件**不含** honeypot `_honey` 隐藏字段——加了会让 FormSubmit 把自动测试提交当作垃圾。是否需要另议。

## Task 2 · 全站去邮箱（逐处）

| # | 位置 | 原 | 现 |
|---|---|---|---|
| 1 | `page.tsx:9` shipping | `Tracking is provided by email as soon as your order leaves China.` | `Tracking is provided as soon as your order leaves China.` |
| 2 | `page.tsx:34` size-guide | `Email us your pet's measurements and the product you're considering — we'll recommend a size.` | `Send your pet's measurements and the product you're considering through the form on our Contact page — we'll recommend a size.` |
| 3 | `page.tsx:46` about | `Questions about a piece, sizing or an order? Email hello@thecollected.pet — we reply within one business day.` | `…? Use the form on our Contact page — we reply within one business day.` |
| 4 | `page.tsx:53` contact | 块标题 `Email` / `hello@thecollected.pet — we reply within one business day.` | 标题 `The form` / `Fill in the form on this page — it comes straight to us, and we reply within one business day.` |
| 5 | `page.tsx:55` contact | `…write to the same address with a short note about who you are.` | `…use the same form and say who you are in the message.` |
| 6 | `page.tsx:62` privacy | `name, address, email and payment information` | `name, address, contact and payment information` |
| 7 | `page.tsx:64` privacy | `…by emailing us.` | `…through the form on our Contact page.` |
| 8 | `page.tsx:65` privacy | `Questions about privacy? Email hello@thecollected.pet.` | `Questions about privacy? Use the form on our Contact page.` |
| 9 | `page.tsx:72` terms | `We confirm by email.` | `We confirm every order before it ships.` |
| 10 | `page.tsx:75` terms | `Questions? Email hello@thecollected.pet.` | `Questions? Use the form on our Contact page.` |
| 11 | `checkout/page.tsx:20` | `A confirmation is on its way to {email \|\| "your email"}.` | `Your order is in{email ? `, and a confirmation is on its way to ${email}. ` : ". "}We'll…` |
| 12 | `checkout/page.tsx:58` | `Email address` | `Your email` |
| 13 | `page.tsx:252` 首页订阅 | placeholder `Your email address` | `Your email` + `aria-label` |
| 14 | `Footer.tsx:37` 页脚订阅 | placeholder `Email address` | `Your email` + `aria-label` |

**两处措辞判断（请 Muse 复核）：**

- **隐私页 `We confirm by email` → `We confirm every order before it ships`（条款页）。** 原句是"我们用邮件确认订单"，改成"每单发货前确认"。这是**语义替换**，不只是删词——因为"确认"这个动作本身要保留，但站内已不显示邮箱。若你要求保留"通过顾客填写的地址确认"，需另行措辞。
- **结账页确认语。** 把 `your email` 兜底删掉，只在顾客填了地址时显示"confirmation is on its way to {地址}"。

## 未动

- 30 天窗口、运费规则、毛衣尺码（15 格）、价格、发货政策、退货寄回地址。
- `public/llms.txt`（无邮箱）。

## 差异规模

```
src/app/checkout/page.tsx     |  4 ++--
src/app/page.tsx              |  4 ++--
src/app/pages/[slug]/page.tsx | 29 ++++++++++++++++++-----------
src/components/Footer.tsx     |  2 +-
4 files changed, 23 insertions(+), 16 deletions(-)
+ src/components/ContactForm.tsx（新建，115 行）
```
