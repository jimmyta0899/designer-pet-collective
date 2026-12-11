# INBOX v103 — Pet：修 §B 走查发现的 3 处 + 补 C3 原链接 + 补 6 个 step webm

背景：v102 §B 已上线（REVIEW v66 = REVISE）。§A（Clerk + 自建系统）仍在工作树，等 Jimmy 填 key，本单不动 §A。

## 任务 1：首页卡片 tagline 换行与截断

- 四栏区 "Four bowls. One base." 里 Wind Erosion、Lake 两张的 "—" tagline 换行成两行，benefit 句被中途截断加 "…"。
- 把 Wind Erosion、Lake（其余两张也检查）tagline 缩短到四栏能放下一行；benefit 句不许中途截断，要么缩短、要么完整换行。
- 只改文案长度/断行，不改价格、不改说法、不编新卖点。

## 任务 2：91 秒正片海报 + 标签时长 + 时间显示

- 海报仍是大片空白米色（重载两次都一样）：换成真正的有内容帧；先确认现有海报文件本身是不是空白帧。
- 标签 "91 SEC" 与播放器总时长 1:24 对不上：核实视频文件实际时长，标签改对。
- 播放器时间显示卡在 0:00（进度条在走）：修好。

## 任务 3：品牌页轮播 6 标题各配一张图

- 现在 6 个标题只用 2 张图轮换（1/3/5 同一张、2/4/6 同一张）。图库里有 gallery/01、07、p-01 等可用，每张标题配一张不同的图。

## 任务 4：C3 表补原链接（Muse 已找到的 10 条确认链接）

- 按以下链接核对价格。CSV 价与搜索价对不上的，以链接详情页为准；详情页需登录打不开的，写明"搜索页价"并标待核。
- Wind Erosion 碗 ¥42.05
  https://item.taobao.com/item.htm?id=830032492874
- Giant Rock 碗 ¥42.05
  https://item.taobao.com/item.htm?id=829651606160
- Volcano 碗 ¥42.05
  https://item.taobao.com/item.htm?id=829649014200
- Lake 碗 ¥59.65
  https://item.taobao.com/item.htm?id=830026700504
- European Crystal Collar ¥288
  https://item.taobao.com/item.htm?id=1076034111055
- European Crystal Harness ¥360
  https://item.taobao.com/item.htm?id=1076046091723
- Striped Sweater ¥147
  https://item.taobao.com/item.htm?id=1083782938538
- Dog Hoodie ¥147
  https://item.taobao.com/item.htm?id=1083781222289
- Cinque Terre Harness ¥167
  https://item.taobao.com/item.htm?id=1055016425740
- Matching Dog Tee ¥121
  https://item.taobao.com/item.htm?id=1084794173424
- 海绵（淘宝 ¥29.8 / 天猫 ¥23.4 两个链接）与猫背心（猫狗通用款）两条等 Jimmy 确认，本单不写死；4 个套装 + Perfectly Paired 无单独链接，来源就是碗 + 项圈两条。
- Magnet Square、bling-poo-bag、cilinpark-dog-charm 仍无链接，标出来不下掉。

## 任务 5：补 6 个 step .webm

- 被删的 6 个 step .webm（step-02-open、step-03-snap-bowl、step-04-add-water、step-06-clean、step-07-swap、step-08-set）不在快照里；从已找回的同名 mp4 转码生成，放回 public/motion/。只补文件，不改页面。

## 红线

- 不改价格、不开付费套餐/订阅、不写 key/密码进仓库或聊天、不动 §A 文件、不改已验证的支付配置；只走 source 分支 → Vercel 生产；build 必须通过；上线后逐项验并写回执。
