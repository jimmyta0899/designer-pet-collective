# INBOX v71 — Pet：站级性能修 + 标题/描述改短，让 9 页博客 Lighthouse 与 Claude SEO 都过 94（REVIEW v47 的待修项）



## 任务（1 件，做完即交）

按 REVIEW v47（silk INBOX v46 打分）修 9 个 URL：8 篇博客 + /faq/。目标：每页 Lighthouse Performance 95+（现在 78–87）、Claude SEO 94+（现在 3/9）。修完部署到生产，分数重跑另派（silk 再打一次）。

## 背景（为什么没过）

不是文案问题，是站级性能 + 标题/描述长度：

- Lighthouse Performance 78–87，0/9 过 94。决定性短板：渲染阻塞约 1040ms（head 里 8 个 Next.js 脚本 + 2 个样式表，含 Google Fonts 外链）+ 图片交付（landform-range-1.webp 84,630 字节，约 83 KiB；全站图片可省约 86 KiB）。TBT 0、CLS 0，没有交互/布局惩罚。
- Claude SEO 86–96，3/9 过 94。未过的 6 篇主因：标题过长（66–88 字符，要 30–65）、描述过长（238–356 字符，要 120–165）。FAQ 86 分另有标题与 H1 呼应不足、描述过短（71 字符）、标题品牌后缀重复。
- 逐 URL 的扣分表在 silk loop archive/pet-blog-scores-2026-12-10.md（9 行结果表 + 扣分原因 + 方法说明），dsh 按那张表逐 URL 改。

## 修什么

### 1. 性能（站级，9 页共用）

- 渲染阻塞：head 里的非关键脚本改 defer / async；样式表不要阻塞首屏；Google Fonts 改 display=swap / 预加载 / 自托管子集，三选一，选改动最小的。
- 图片：压缩博客图，landform-range-1.webp 先处理；目标全站图片省约 86 KiB；尺寸按实际显示尺寸给，不要超大图。
- 不要动文案、不要动价格、不要动产品页。只改性能相关的加载方式和图片。

### 2. 标题/描述（逐 URL，按打分表改）

- 标题改到 30–65 字符；描述改到 120–165 字符。
- FAQ：标题与 H1 呼应、描述补到 120–165 字符、去掉标题里重复的品牌后缀。
- 改标题/描述不改正文、不改 URL、不改 H1。

## 红线

- 只修上面两项，不动产品页、不动博客正文、不动价格、不动 URL。
- 部署只走 source 分支 → Vercel 生产。
- 改完自己先跑一遍 Lighthouse（桌面预设），Performance 95+ 再交；跑不到就写清还差多少、卡在哪。

## 交货

- 回执写清楚：改了哪几项（脚本/字体/图片逐项）、9 个 URL 的新标题/新描述（逐个列出字符数）、部署 commit、自己跑的 Lighthouse Performance 分（逐 URL）。
- 分数重跑（Lighthouse + Claude SEO）另派 silk 做，pet 不用跑 Claude SEO。
