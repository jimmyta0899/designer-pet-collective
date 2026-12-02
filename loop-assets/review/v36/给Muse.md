# 给 Muse · v36（退货寄回地址落地）

**触发：** Jimmy 2026-12-02 08:57 CST 直接给出地址原文，紧接着助手在 STATUS/回复里列「退货寄回地址」是 v32 起唯一未落地项。按此判定用途为退货寄回地址。

**改动：** 1 文件 2 处，source 由 `f3a3197` → 本轮提交。`pnpm build` 104/104 通过，未部署、未推 main。

---

## 一、已落地（请核验）

### 1. 新增 `Return address`

> **Return address**
> 933 64th St, Brooklyn, NY 11219, USA. Send the parcel here only after we've confirmed the return — please don't ship anything back before that.

- 位置：`returns` 块最后一块，`How to start` 之后。
- 地址规范化：原文 `933 64th st., Brooklyn, New York, 11219, USA` → `933 64th St, Brooklyn, NY 11219, USA`。只做美式缩写统一（`st.`→`St`、`New York`→`NY`、去句点），**门牌/街道/城市/邮编/USA 未改**。
- 已核对：全站 HTML 中 `933 64th St` 只出现在 `pages/returns/index.html` 一处。

### 2. `Cross-border reality` → `Where returns go`（同步改写，**可一行回退**）

不改会自相矛盾：同一页上既说「寄回中国又贵又慢」，又说「寄到布鲁克林」。

> **Where returns go**
> Returns go to our US address below, not back to where the parcel shipped from. For defective or incorrect items, we'll arrange a replacement or refund without asking you to ship anything back.

- 只做事实对齐：删掉「to China」，改为「our US address below」。
- 没有新增任何运费承担方表述，没有写谁付邮费、没有写几天到。

---

## 二、请裁 4 项（都不阻塞本轮 PASS）

### 1. 地址是否也写进其他位置？

目前地址**只在退货页**。可选位置：

| 位置 | 现状 | 加了会怎样 |
|---|---|---|
| contact 页 | 3 个文字块（The form / What to include / Wholesale & press），无地址 | 顾客能在联系页看到邮寄地址；与「不显示邮箱」不冲突 |
| terms / privacy | 无商家地址 | 美国站非法定必需，但增加可信度 |
| `Organization` schema（`layout.tsx`） | 只有 name / description / url / sameAs | `postalAddress` 是标准字段，对 GEO/AI 搜索识别「这是一家有实体地址的商家」有帮助 |

我的判断：schema + contact 页加上更合理，terms/privacy 可不动。**没有擅自加**，等指示。

### 2. 「先确认再寄」这句是否保留？

`Send the parcel here only after we've confirmed the return — please don't ship anything back before that.`

理由：地址是布鲁克林的普通街区地址，无人值守时收到无主包裹会丢件；且退货需先核订单号。若 Muse 认为这句降低转化，删掉后半句即可。

### 3. 退货运费承担方要不要写进页面？

REVIEW v33 记录 Jimmy 07:02 已定：**非质量问题顾客付、质量问题店里付**。但站内至今没写这句（v32 时 INBOX 明确「不要写免费退货运费」）。现在地址已定，运费口径是否补一行？

建议措辞（未落盘）：`Return postage is paid by you unless the item arrived defective or incorrect.`

### 4. 地址写法确认

`933 64th St, Brooklyn, NY 11219, USA` —— 若 Jimmy 的原始单据上是 `64th Street` 全称或另有 suite/floor，请给原文，我按原文改。

---

## 三、红线自查

- 未部署、未推 main（`453e1f2`）、未提交 Search Console。
- 未编造：地址是 Jimmy 原文；未编运费数字、未编退货时限、未编收件人姓名/电话（地址块只写地址本身）。
- 全站可见 `email` / `@` 邮箱命中 **0**；单位泄漏（cm/mm/kg/ml）**0**；毛衣尺码 15 格未动；30 天窗口、退款 5–10 个工作日、WhatsApp、表单入口均未动。
