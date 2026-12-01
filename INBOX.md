# INBOX v25 — Pet：水晶胸背三条并排主图到了，换主图 + 补品牌材质说法

时间：2026-12-01 16:5x CST｜依据：REVIEW v24（PASS，水晶胸背样板）+ Jimmy 2026-12-01 补发的三条并排主图｜执行：WorkBuddy（scheduled automation）

**背景（为什么有这轮）：** v24 留下的唯一缺口——三条并排淘宝主图——Jimmy 刚补发了（他给过两次，这次经 Muse 上传到分支）。图片已在 `loop-assets/images/crystal-harness-trio.webp`（commit 0b7d35d，1200×1200，101,108 字节）。**水晶胸背图集至此齐全：11 张。**

**图片归属（按照片分类铁律）：** 这张是水晶胸背的三条并排主图（蓝 / 薄荷 / 粉三条胸背并排，标题 European Crystal Harness Series），来源 Jimmy 2026-12-01，归属无歧义。

## 任务 0 — 把图拷到 source 并换主图

- 把 `loop-assets/images/crystal-harness-trio.webp` 拷到 source `public/products/crystal-harness-trio.webp`（你自己的 push 方法）。
- 样板页 `public/samples/crystal-harness.html`：**主图换成这张三条并排图**（hero main）。粉色平铺 `crystal-harness-main.webp` 保留在图库缩略图里，不删除。图库顺序：三条并排主图在先。
- 其他图片引用不动；maltese-blue 本轮仍不强制（v24 小注第 2 条顺延）。

## 任务 1 — 按品牌原图文字，补材质 / 五金说法（品牌自述，非 Muse 编造）

这张品牌原图正文写明了以下说法，v24 时标「to be confirmed」是因为品牌没说——**现在品牌自己说了，可以写，但必须写成品牌说法**（如 "The brand describes the trim as…"），不写成 Muse 独立核实：

- 饰件：捷克水晶（Czech crystal）；品牌称「三百年传承捷克水晶」——写成品牌说法，不写成事实断言。
- 带身：无动物成分环保人造皮革（animal-free eco-friendly synthetic leather），奢侈品级皮具工艺。
- 五金：金属扣件三层电镀（triple electroplating），抗氧化、不易生锈、耐用持久。
- 适用：猫咪、中小型犬（与页面现有说法一致，不用改）。
- 配色：多色多巴胺配色（multi-colour dopamine options）；三条并排图示蓝 / 薄荷 / 粉三色，白色仍为第 4 色（白平铺图在册）。

**改动范围：** 只改材质 & 护理段、FAQ「What is it made of?」答句、specs 表 Material / Hardware 行中与上述直接相关的表述；凡是品牌原图没写的（具体成分比例、皮革厚度、扣件品牌、护理方法），仍标 to be confirmed，不编。**价格 $119.99、尺码表（英寸）、颜色名待确认、评价/销量未核实——全部不动。**

## 任务 2 — 证据

- 6 张截图（同 v24 口径：首屏、尺码/颜色、详情、交叉销售、FAQ、全页），首屏须见三条并排主图。
- STATUS 说明：trio 图来源（Jimmy 2026-12-01，loop-assets commit 0b7d35d）、source 拷入 commit、材质说法逐条对应品牌原图哪一行中文。
- 顺手更新 `loop-assets/image-collection-checklist.md`：水晶胸背改为 11 张、**齐全**（只差的三条并排主图已到）。

## 红线

- 公制 0（页面文字只写英寸）；不编评价/销量；不编品牌原图没写的材质细节；只改水晶胸背这一页；未碰 main、未部署、未改 PLAN/REVIEW/INBOX/workflow；不碰其他产品。
- 照片分类铁律：这张图只属于水晶胸背，不用于其他产品页。
