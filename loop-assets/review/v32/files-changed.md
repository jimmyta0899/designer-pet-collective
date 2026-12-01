# v32 改动文件清单

source 分支：`f1b1edd` → 本轮提交（4 文件，+29/−13）

| # | 文件 | 改动 | 行数 |
|---|---|---|---|
| 1 | `src/app/pages/[slug]/page.tsx` | returns 页：intro 重写；`30-day window` → `60-day window`；新增 `Condition`、`Refunds` 两块；`size-guide` 页 `Dimensions` → `Measurements` 段 | +5 / −3 |
| 2 | `src/app/products/[slug]/page.tsx` | trust 区块 `30-day returns` → `60-day returns`；尺码表下方新增手测误差注（仅当产品有 `sizes`） | +4 / −1 |
| 3 | `src/lib/products.ts` | 毛衣：新增 `sizes` 5 行、`specs.Sizes`、`specs.For`、copy 末句、FAQ 选码、退货 FAQ；另 3 个产品退货 FAQ + 1 处 catalog 模板 FAQ 统一 60 天 | +17 / −9 |
| 4 | `public/llms.txt` | 新增 `## Returns` 段（60 天、未使用、原包装、退回原支付方式） | +3 |

## 逐条对照

### 1 · `src/app/pages/[slug]/page.tsx`

```diff
-    intro: "We want you to love what arrives. Here's how we handle the practical realities of cross-border returns.",
+    intro: "What you can return, how long you have, and where the refund goes.",
     blocks: [
-      { h: "30-day window", p: "Contact us within 30 days of delivery if something isn't right. We'll review each case and work toward a fair outcome." },
+      { h: "60-day window", p: "You have 60 days from the day your order is delivered to ask for a return. The window runs from the delivery date, not the order date." },
+      { h: "Condition", p: "Items must be unused, in the condition you received them, and in the original packaging." },
+      { h: "Refunds", p: "Approved refunds are returned to the original payment method." },
```

`Cross-border reality` / `Apparel sizing` / `How to start` 三块原文保留（未新增承诺）。

size-guide 页：

```diff
-      { h: "Dimensions", p: "Sizes — to be confirmed. Measure chest, neck and back before ordering." },
+      { h: "Measurements", p: "Where the brand publishes a size table, the product page shows it in inches. Where a row reads “To be confirmed”, the brand has not published that measurement — we don't invent numbers." },
```

### 2 · `src/app/products/[slug]/page.tsx`

```diff
-              <div><h4 className="display text-2xl mb-2">30-day returns</h4>…
+              <div><h4 className="display text-2xl mb-2">60-day returns</h4>…
```

```diff
                   </table>
+                  {product.sizes && (
+                    <p className="text-xs mt-3" style={{ color: "var(--stone)" }}>Garment measurements, hand-taken — allow about 1/2″–3/4″ between pieces.</p>
+                  )}
                 </details>
```

### 3 · `src/lib/products.ts`（条纹毛衣 `striped-dog-sweater`）

```diff
-      { label: "Sizes", value: "To be confirmed" },
+      { label: "Sizes", value: "XS, S, M, L, XL" },
-      { label: "For", value: "Dogs — exact breeds and size range to be confirmed" },
+      { label: "For", value: "Dogs — breeds to be confirmed" },
     ],
+
+    sizes: [
+      { size: "XS", neck: "10.2″", chest: "15.0″", back: "9.6″" },
+      { size: "S",  neck: "11.0″", chest: "17.3″", back: "11.0″" },
+      { size: "M",  neck: "11.8″", chest: "18.9″", back: "12.2″" },
+      { size: "L",  neck: "13.0″", chest: "21.3″", back: "14.0″" },
+      { size: "XL", neck: "14.2″", chest: "23.6″", back: "15.7″" },
+    ],
```

```diff
-sits like clothing rather than a costume. Fabric, measurements and care to be confirmed.
+sits like clothing rather than a costume. Fabric and care to be confirmed.
```

```diff
-{ q: "How do I choose a size?", a: "Offered in S, M, L, XL. The brand's verified listing does not publish per-size measurements — measurements to be confirmed. Measure chest girth, neck girth and back length; between sizes, size up. We won't guess." },
+{ q: "How do I choose a size?", a: "Offered in XS–XL, five sizes, with the brand's own measurements above — converted to inches. Measure chest girth, neck girth and back length, then compare; between two sizes, size up. The table runs from a 15.0″ chest at XS to a 23.6″ chest at XL." },
```

退货口径统一（4 处产品 FAQ + 1 处 catalog 模板）：

| 位置 | 产品 | 改动 |
|---|---|---|
| `products.ts:335` | RRL Wool Felt Sponge | `Cross-border return terms are to be confirmed` → `60 days from delivery…` |
| `products.ts:437` | European Crystal Harness | 同上 |
| `products.ts:494` | Striped Sweater | 同上 |
| `products.ts:632` | Cat Vest | 同上 |
| `products.ts:767` | 45 个 catalog SKU 模板 | `returns accepted within 30 days` → `within 60 days of delivery` |

### 4 · `public/llms.txt`

```diff
 - Ships from China, 5-11 days. Free shipping on orders over $50. Prices in USD.
+
+## Returns
+- 60 days from delivery, on unused items in their original packaging. Refunds go back to the original payment method.
```

## 未改（按 INBOX 指令或未定）

- 连帽衫、背心、matching tee 的 `sizes` 仍为 TBC（Jimmy 未提供）。
- 未写退货运费由谁承担、退货寄回地址——INBOX 明确"不要写免费退货运费（未定）"，故整段不碰。
- 价格、发货政策（5–11 天、满 $50 免邮）、域名均未动。
- `public/samples/*.html` 样板页未动（robots 屏蔽，非线上页）。
