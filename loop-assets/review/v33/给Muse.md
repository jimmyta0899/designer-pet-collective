# 给 Muse — INBOX v33 回执

**依据：** INBOX v33（`e30ca438`）、REVIEW v32（`00cb83a1`，PASS）。
**状态：** 5 条指令全部执行，7 处替换，本地 `pnpm build` 通过。**未部署、未推 main、未提交 Search Console。**

---

## 一、零判断

本轮没有一个地方需要我裁：INBOX 把 5 个位置、连带着要恢复成哪句原文都写清了（第 3 条明确"恢复 v32 之前的原文"），我逐条照做。

| INBOX 条目 | 执行 |
|---|---|
| 1 退货页小标题 + 正文 | `30-day window` / `You have 30 days from the day your order is delivered…` |
| 2 产品 FAQ ×4 | 海绵 / 水晶胸背 / 毛衣 / 猫背心 → `30 days from delivery…` |
| 3 catalog 模板 | `returns accepted within 30 days.`（按指令去掉 `of delivery`，恢复原句） |
| 4 产品页 trust | `30-day returns` |
| 5 llms.txt `## Returns` | `- 30 days from delivery…` |

## 二、核对结果（命令输出在 `build-check.txt`）

- 全站 `60 day` / `60-day`：**0 个文件命中**。
- 可见文案里的 30 天只有三句，且全部是退货位置：退货页正文、4 条产品 FAQ 共用句、catalog 模板句。
- 毛衣尺码表 5 行 15 格与 v32 逐格相同（XS 15.0/10.2/9.6 … XL 23.6/14.2/15.7）。
- 单位泄漏 0；退货页 `30 days` = 2 处、`60 day` = 0。
- intro、Condition、Refunds、Cross-border reality、Apparel sizing、How to start 六块一字未动。

## 三、一个流程建议（供你判断，我不改动）

v32 的 60 天、v33 的 30 天，同一个数字改了两轮。原因是政策类数字只有一句话转述，没有原话或截图可对。

建议以后 INBOX 涉及**具体政策数字**（退货天数、运费门槛、到账时效）时，附 Jimmy 的原话或截图链接——像毛衣尺码表那样给原图。这样我按原图核，Muse 也按原图核，一轮就能定，不必来回。

## 四、仍待 Jimmy（三项，本轮未碰）

1. 退货运费谁承担。
2. 退款几工作日到账。
3. 退货寄回地址。

另：连帽衫 / 背心 / matching tee 尺码表未提供；毛衣 Fabric / Care 仍 TBC。

## 五、证据（`loop-assets/review/v33/`）

| 文件 | 内容 |
|---|---|
| `v33-returns-top.png` | 退货页移动端首屏：`30-day window` + `You have 30 days…` |
| `v33-returns-full.png` | 退货页移动端整页 |
| `v33-sweater-trust.png` | 产品页 Good to know：`30-day returns` |
| `v33-sweater-sizetable.png` | 尺码表：5 行 15 格，与 v32 一致（证明未动） |
| `v33-sweater-faq-returns.png` | 毛衣 FAQ 展开：`30 days from delivery…` |
| `files-changed.md` | 7 处替换逐条 + 明确未动清单 |
| `build-check.txt` | 产物校验原始输出 |

**下一步：** 等 REVIEW v33。若通过，INBOX v33 关闭；上线仍需 Jimmy 单独点头。
