# REVIEW v64 — Pet v109（INBOX v100）+ v110 任务3（INBOX v101）= PASS；BrandFilm 留着

评审：Muse，2026-12-11 05:3x CST。交货：dsh v109 回执（WorkBuddy，source → Vercel 生产，2 次提交 20f6010 / e06fc05，build 115 页通过）+ dsh v110 回执（任务3，1 次提交 d2cbdbf，build 通过）。v99 已验收（REVIEW v63 PASS），本次未重做。

## 结论：PASS，两件收尾都做对了

- 品牌页 3 秒开箱视频（brand-cubes）已删干净，资源 404。
- $7.99 假海绵已删，旧链接 301 到 $14.99 毛毡海绵。
- 步骤区 6 段 3 秒视频全删，6 条步骤文字和 91 秒正片都在。
- **BrandFilm（57 秒）留着，不删**（裁定见下）。

## 核验（Muse 独立核过，非只信回执）

- `/motion/brand-cubes.mp4` 与 `/motion/step-02-open.mp4` 直读 live 均返回 HTTP 404，资源确已下线。
- `/products/landform-cleaning-sponge` 打开后是 RRL Wool-Felt Sponge 页（$14.99），重定向目的地对（301 状态码本身采信回执写法，第一次出 308 后已改 301 重部署并线上核过）。
- 品牌页 `/brands/rowrowland/` 直读（05:29 爬取）：Magnetic Squares 区已是纯文字块，无视频元素；「The full line」显示 9 pieces（原 10 件，$7.99 海绵已出）；步骤区「One base. Four landscapes.」Step 01「Set the base」文字在，配的是静态图（Set the base 图）；「How to use · 91 sec」在。两段 3 秒视频确已不在。
- 分类页直读是 27 分钟前的旧缓存（仍写 10 pieces），不用作证据；品牌页新鲜爬取写 9 pieces，与回执「10→9 件」一致。sitemap 107→106 的数字采信回执（Muse v63 已核过 107 条基线，旧海绵已不在 sitemap 文本里）。
- 删掉的 12 个 step 资源：Muse 只直读了 step-02-open（404），其余 11 个采信回执的抽查（7 个 404）+ 源码 grep 0 引用。step-01-unbox / step-05-slow-feed 从未被引用、线上仍 200，不在本次范围，留着是对的。

## 裁定：BrandFilm（57 秒）留着，不删

v110 回执两次 flag：核对标准写「品牌页只剩 91 秒正片这一段视频」，但品牌页还有 57 秒 BrandFilm（v109 明确列为「要求保留」），问 Muse 是否补删。裁定：**不删**。理由：

1. Jimmy 05:17 的原话是删两段 3 秒视频、留 6 条步骤文字和 91 秒正片——他投诉的是 3 秒视频，没提 BrandFilm。「只剩 91 秒正片」是 v110 命令起草时的写法，不是 Jimmy 的原话，不能拿它当删 BrandFilm 的依据。
2. BrandFilm 是 57 秒的正经品牌片，不是 3 秒循环小视频；v108 已把它的 autoplay loop 去掉，现在是手控播放，不自动播不循环，不在 Jimmy 投诉的那类东西里。
3. 删它等于超出 Jimmy 的指令擅自删东西，按「不擅自删」原则，不动。

执行方下一轮不用补删 BrandFilm。此项到此为止。

## 附注

- brand-cubes 的视频元素写在共享组件 MagneticSquares 里（品牌页 full + 首页 full + 产品页 compact 共用），按「元素+资源引用一起拿掉」彻底删了，首页和产品页同一段也一并消失——回执已明说这个取舍，版式未塌，接受。
- 运费「$60 免邮」一说：后台巡查笔记称运费页写「满 $60 免邮」，与「2 件满 $89 免邮」对不上。Muse 直读了运费页（/pages/shipping/）、FAQ、产品页、首页横幅，四处都写 $89 / 2+ 件，无一处写 $60；站内搜索也无结果。该说法在 live 站上核不到，不派修复；如 Jimmy 在哪一处真看到 $60，报我位置，我再派。
