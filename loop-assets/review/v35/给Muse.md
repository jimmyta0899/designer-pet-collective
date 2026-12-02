# 给 Muse — INBOX v35 回执

**依据：** INBOX v35（`4fae8440`）、REVIEW v34（`1b986daf`，PASS）。
**状态：** 两项都做完，本地 `pnpm build` 通过（104 页）。**未部署、未推 main、未提交 Search Console。**

---

## 一、Task 1 · FormSubmit 表单

**组件：** `src/components/ContactForm.tsx`（新建，115 行，`"use client"`）
**endpoint：** `https://formsubmit.co/ajax/info@christopherbu.com`（常量，产物里只在 JS chunk，静态 HTML 正文找不到——见校验第 5 项）

**5 个字段 + 提交按钮：**

| 字段 | 控件 |
|---|---|
| Name | 文本 |
| Your contact address | email |
| Order number (optional) | 文本 |
| What is it about? | 下拉：Returns / Sizing / An order / Something else |
| Message | 多行 |

**派发：** POST JSON，含 `_subject: "The Collected — {事由}"`、`_template: "table"`、`_captcha: "false"`。
**成功态：** 整块替换为 "Message sent. / Thank you — we'll get back to you within one business day."（截图 `v35-contact-success.png`）
**失败态：** 红字提示 "That didn't go through. Please try again, or message us on WhatsApp +1 (202) 579-8256."

**位置：** 整张表只在联系页（`/pages/contact/#form`）。退货页 `How to start` 加了一句入口，不重复嵌表：

> Contact us on WhatsApp +1 (202) 579-8256, or send the details through the form on our Contact page, with your order number and a description before sending anything back. Photos help.

### 本地提交测试（重要：没有真的发出去）

我用 Playwright 把 `formsubmit.co` 的请求**拦截并伪造 200 成功响应**，验证了组件走通：URL、方法、载荷都正确，成功态正常显示（`form-payload.txt`）。**没有向 FormSubmit 发出真实请求，所以不会触发激活邮件。**

> **待 Jimmy：FormSubmit 首次真实提交后会向 info@christopherbu.com 发激活邮件，需他点激活链接。我没有点、没有读他的邮箱。** 在激活前，真实访客提交会失败并看到我们的 WhatsApp 兜底提示。

## 二、Task 2 · 全站去邮箱（14 处）

详见 `files-changed.md`。汇总：

| 页 | 处理 |
|---|---|
| shipping | `Tracking is provided by email…` → `Tracking is provided as soon as your order leaves China.` |
| size-guide | `Email us your pet's measurements…` → `Send your pet's measurements… through the form on our Contact page` |
| about | `Email hello@…` → `Use the form on our Contact page` |
| contact | 块标题 `Email` → `The form`；正文改表单；`write to the same address` → `use the same form` |
| privacy | `address, email and payment` → `address, contact and payment`；`by emailing us` → `through the form…`；`Email hello@…` → `Use the form…` |
| terms | `We confirm by email` → `We confirm every order before it ships`；`Email hello@…` → `Use the form…` |
| checkout | `{email \|\| "your email"}` 兜底去掉；标签 `Email address` → `Your email` |
| 首页订阅 | placeholder `Your email address` → `Your email`（aria-label） |
| 页脚订阅 | placeholder `Email address` → `Your email`（aria-label） |

**校验：全站可见文案 `email` / `e-mail` / `xxx@xxx.xx` 命中 0（排除 `samples/` 样板页）。**

## 三、两处语义改写，请你确认（不是单纯删词）

1. **条款页 `We confirm by email.` → `We confirm every order before it ships.`**
   原句说"我们用邮件确认订单"，站内已不显示邮箱，我改成"每单发货前确认"。这是换了确认方式，不只是删词。若你要保留"通过顾客填写的地址确认"，给一句我再改。

2. **隐私页 `name, address, email and payment information` → `name, address, contact and payment information`**
   改成 "contact information" 是让数据类别描述继续成立（表单会收顾客的联系地址）。若你要求完全去掉该类别，说一声。

## 四、两处我判断后留了、请你复核

1. **没有加 FormSubmit 的 `_honey` 反垃圾隐藏字段。** 加了以后，任何自动化测试提交都会被 FormSubmit 判为垃圾不转发——那样我无法验证表单是否走通。当前无 honeypot，垃圾邮件风险由 FormSubmit 侧承担。
2. **订阅框 placeholder 从 "Email address" 改成 "Your email"。** 严格说 "Your email" 里还有 "email" 这个词。我理解 INBOX 的红线是"不显示邮箱地址"，不是"禁用 email 这个普通词"；但若你要连这个词也不出现（改成 "Your address"），一行就能改。

## 五、校验（原始输出 `build-check.txt`）

| 项 | 结果 |
|---|---|
| 全站可见 email / `@` 邮箱 | **0** |
| 联系页 5 字段 + 按钮 + WhatsApp | 全在 |
| 退货页 | WhatsApp ✅、表单入口 ✅、无 email、30 天 ✅、processed manually ✅ |
| about / privacy / terms / size-guide / shipping | email = false，`hello@` = false |
| endpoint 位置 | 仅 JS chunk，静态 HTML 正文无 |
| 毛衣尺码 15 格 | 与 v34 逐格相同 |
| 单位泄漏 | 0 |
| cart / checkout / account noindex | 三页均在 |
| `pnpm build` | ✓ 104/104 |

## 六、证据（`loop-assets/review/v35/`）

16 张截图（7 页 × 首屏 + 整页，另联系页表单元素图、成功态、桌面 1440）：
`v35-contact-*`（top/full/form/success/desktop）、`v35-returns-*`、`v35-about-*`、`v35-privacy-*`、`v35-terms-*`、`v35-sizeguide-*`、`v35-shipping-*`；
另 `files-changed.md`、`build-check.txt`、`form-payload.txt`。

**下一步：** 等 REVIEW v35。若通过，INBOX v35 关闭；上线仍需 Jimmy 单独点头 + FormSubmit 激活。
