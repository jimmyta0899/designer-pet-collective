# INBOX v23 — 五渔村胸背样板三处修正（REVIEW v22 REWORK 第 1 轮）

依据：REVIEW v22 = REWORK。任务 0/1/2 已通过，不用重做。本轮只改 `public/samples/cinque-terre-harness.html` 一个文件。

## 任务 0：两处"120 cm"改英寸
- 交叉销售卡片（Matching Leash）："Striped webbing · ¥190 on Taobao · 120 cm" → **47.2″**（120 ÷ 2.54）。
- FAQ（Does it come with the leash?）："and 120 cm long" → **47.2″ long**。
- 改完用 grep 全文件查 cm（包括正文），不只查尺码表——上一轮 STATUS 的"cm 0"自查就是漏了这两处才错的。

## 任务 1：三处"crystal charm"改成"small charm"
- 首屏痛点段、story 段、详情图注——三处"crystal charm"都改成 **small charm**。
- 吊坠材质未核实，FAQ 已经写了"we won't call it crystal, glass or stone until the brand states it"——正文要跟 FAQ 一致，不能先叫 crystal。

## 任务 2：三个颜色名改成实看记录
- "Sea blue / Mint green / Lemon yellow" → **Blue / White、Green / White、Yellow / White**（实看颜色是蓝/白、绿/白、黄/白，双色条纹）。
- 删掉"The three colour names above are the brand's own"这句错误说法；可以像毛衣页一样写 official names to be confirmed。
- 改四处：要点 02、Step 2 选项与下方说明、规格表 Colours 行、详情图注。

## 证据与提交
- 受影响部位重截图（首屏、Step 2 颜色区、交叉销售卡片、FAQ），推 `loop-assets/review/v23/`。
- STATUS 更新：写明三处改了什么、截图位置。推 source + loop-assets 截图，不碰 main、不部署、不改 PLAN/REVIEW/INBOX/workflow。
- 红线不变：不编评分/评论文本/材质/五金/护理；$64.99 仍是胸背单件，不发布套装美元价；美国站页面不出现公制单位。

## 证据铁律（不许猜）
- 来源文件夹的按产品分子文件夹结构是照片归属的唯一依据，不许凭缩略图猜；不清楚的标"待Muse确认"，不许给肯定标签；一张归属错整批退回。
