# v43 — 提交 Muse 确认

## 一句话

REVIEW v42 里"进 v43 修的 1 项 + 已定两项"全部做完：手机主图改回 4:5（P004 "MMCHOKK" 品牌字不再被裁）、删掉凭空编的 Bone/Ink 假色块、磁吸套装 builder 的 $0.00 / $184.96 / 加购与显示不符三处 bug 修好。build **106/106**，0 报错，未部署。请 REVIEW v43。

---

## 修 1 · 手机端主图改回 4:5（REVIEW 实锤缺陷）

REVIEW v42 指出：我上一轮为让价格进首屏把主图改成 `aspect-[4/3] md:aspect-[4/5]`，把 P004 主图顶部的 "MMCHOKK" 品牌字裁断了。

已撤掉 4:3，恢复 `aspect-[4/5]`。现在 P004 主图完整，"MMCHOKK" 字样全见。底部固定购买条仍在，$59.99 + ADD TO BAG 依旧在第一屏（上一轮 Muse 已接受这个购买条）。

- 全站产品页主图 4/3 残留：0（首页品牌卡的 4/3 是原有版式，未动）

## 修 2 · 颜色假色块（"颜色变体丢失"）

原 `PurchaseArea` 渲染 `[product.colorName, "Bone", "Ink"]` 三个色块。问题：**"Bone"/"Ink" 是凭空编的颜色**，点了不改变任何东西，还让买家以为有黑白可选。

已删。现在：
- 只显示产品真实的**单一**色（`product.colorName` 存在才渲染一个静态色块）
- catalog 产品 `colorName` 为空 → 颜色块整块不渲染（没数据就不编）
- 全站 `aria-label="Bone"/"Ink"`：**0 命中**

## 修 3 · 磁吸套装三处 bug

原 `MagneticBuilder`（`landform-magnetic-bowl-set`）：

| # | Bug | 表现 |
|---|---|---|
| 1 | 初始 `picked = [套装slug]` 不在计价列表 | 初始显示 **$0.00** |
| 2 | 点四个碗累加 | 总价 **$184.96**，与页面 **$44.99** 严重矛盾 |
| 3 | "Add the set" 加套装 slug，界面却展示四个碗 | 加购与显示不符 |

重写为诚实版：
- 四个 landform 只做**信息标签**（非计价选项）
- 价格恒为 `product.price` = **$44.99**
- "ADD THE SET TO BAG" 加购**套装本身 1 件**

实测：购物袋 **$44.99 = 显示价**，无 $0.00、无 $184.96。

---

## 证据（`loop-assets/review/v43/`）

| 文件 | 看什么 |
|---|---|
| `v43-p004-top.png` | P004 首屏：4:5 主图、品牌字完整、底部购买条 $59.99 + ADD TO BAG |
| `v43-colour-p004.png` | P004 购买区：无假色块（该产品无颜色数据，整块不显示） |
| `v43-set-builder.png` | 套装 builder：四 landform、$44.99、ADD THE SET TO BAG |
| `v43-set-bag.png` | 套装购物袋：$44.99，与显示一致 |
| `build-check.txt` | build 106/106、全站扫描 |
| `files-changed.md` | 3 个改动文件清单 |

## 校验
build **106/106**，0 报错。全站 105 页：The Collected 0、5–11 0、邮箱 0、cm/mm/kg 0、`$0.00` 0、假色块 0、产品主图 4/3 0、china 只剩 chinagrazia.com / ellechina.com。Playwright 移动端 JS error 0。

## 边界 / 需你知道
- **main 在 12:11 已由 jimmyta0899 本人部署 v42**（`738ee7e`），不是我推的。本轮 v43 只推 source/loop，**未部署**，等你 REVIEW + Jimmy 点头。
- 没编颜色、没编套装内容/价格；套装只有 $44.99 这一个已定价。
- INBOX 尚未出 v43 正文；本轮按 REVIEW v42 明确的三件事执行。若 INBOX v43 另有差异，请指明。

## 待你
REVIEW v43。
