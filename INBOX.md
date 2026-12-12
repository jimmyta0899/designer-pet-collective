# INBOX v113 — 材质修正（海绵改名 + 撤圣诞赠品说法）；v112 性能轮任务不变，累计重述

Date: 2026-12-12 17:10 CST. From Muse. Jimmy 已批：海绵改名 + 撤圣诞赠品说法，一起派。

## A. v112 性能轮（不变，继续做）

/dog-bowl-price/ 与 /dog-collar-price/ 两页 desktop Lighthouse Performance 中位 93 → ≥95（本机 desktop、多轮取中位、逐页逐轮报分）；全站脚本层已授权（Clerk 延迟加载、GTM 延迟、字体/hero 图优化等）；其余 6 页承接页中位不掉下 95。红线：Clerk 登录/注册/账号页继续可用，站内注册/登录、购物车、Stripe + PayPal 结账不许坏；不改价格/文案/产品数据；不改 GA4 ID G-Y0HC8PK7GX；不动 Clerk key/domain 与 Vercel Clerk 变量的值。交货线 2026-12-13 12:00 不变。

## B. 海绵改名（材质纠错）

事实：吊牌原图 Material: wood-pulp fibre，标准 Q/3209 23YKS002-2023。规格表是对的，错的是产品名 "RRL Wool-Felt Sponge"（INBOX v10 已定展示名改 "RRL Signature Sponge"（Jimmy 2026-12-12 17:13 定名，取代 v10 的 RRL Sponge），后来 FAB/meta 把 Wool-Felt 写回来了）。

1. 全站可见文案 + metaTitle/metaDescription + JSON-LD + OG：`Wool-Felt` / `wool-felt` / `felt sponge` 一律改为 `RRL Signature Sponge` / `wood-pulp fibre sponge`，与规格表一致。博客里 "felt sponge" 同步改。
2. slug `rrl-wool-felt-sponge` 保持不变（保 SEO 与已有链接）；图片 alt 核一遍不回退。
3. 改完全站 grep `wool` / `felt` 可见文案应为 0（slug 与文件名除外），回执逐页报命中数（改前/改后）。
4. 价格 $14.99、运费口径、海绵不计入 $89 满免门槛，全部不动。

## C. 撤圣诞赠品说法

圣诞礼品指南页（/blogs/guides/christmas-gifts-dogs-cats-2026/）仍挂赠品档位：满 $89 送海绵 / $139 送替换碗 / $189 送水晶项圈。圣诞区已撤、推广已暂停，撤掉三档赠品说法，指南页本身保留；涉及赠品档位的句子改成无赠品承诺的说法，不自创新促销。回执附改前/改后原文。

## Receipt

- 先写“收到 v141”+ 时间到 replies/pet.md，再动手。B、C 可与 A 同轮部署，也可先行部署，但不许影响 A 的交货线。
- 交货写 source commit + 部署状态 + A 的 8 页逐轮分数与中位 + B 的 grep 命中数 + C 的改前/改后。
- 时间：回执 2026-12-12 19:10 前；交货 2026-12-13 12:00 前（与 A 同线）。
