# dsh 缺图补采清单 · INBOX v44 第 5 项

Date: 2026-12-04 CST. From loop (source work only; not deployed).

仓库现有图已按内容接进产品页（生活场景、替换装矩阵、护理卡、地貌、底座特写、REDUCE/RECYCLE、包装、替换装单图、文案图、容量对比）。下面 10 项仓库里没有可用的独立图，需要 dsh 按淘宝/品牌方原图补采。

| # | 缺图 | 用在哪 | 要求 |
|---|---|---|---|
| 1 | 1:31 产品视频 | 四款碗产品页（首屏或详情区） | 原片或品牌方授权文件；不要从淘宝详情页录屏；附来源与授权说明 |
| 2 | 独立「餐具尺寸」图 | Wind Erosion / Giant Rock / Volcano / Lake 规格区 | 一张图只讲尺寸，标 cm；不要和容量、材质混在一张信息长图里 |
| 3 | 独立「容量」图 | Wind Erosion（350 ml）、Giant Rock（300 ml）、Volcano（600 ml）；Lake 不标容量 | 单独一张容量图；Lake 的容量淘宝未标，补采时若仍无数字就留空，不要补 0 或估值 |
| 4 | 「磁吸功能使用说明」图 | 四款碗 + 套装页 | 展示碗如何落到 base、磁吸固定；不要用纯文字卡代替 |
| 5 | 「组合方法」图 | 套装页 | 展示 1 base + 1 bowl 的实际组合；不要出现 1 base + 4 bowls 的画面 |
| 6 | CTT 质检 / 认证图 | Wind Erosion 页（现仅文字提 CTT MA/CNAS） | 证书/报告原图，报告编号可读；打码只遮价格与个人信息 |
| 7 | 「每日鲜水」独立图 | 四款碗（Lake 除外，官方注明不适用） | 水位刻度/换水场景；不要与 REDUCE/RECYCLE 拼图 |
| 8 | 「模块化磁吸设计」独立图 | 四款碗 + 套装页 | 模块拆分/叠放，能看出 bowl 与 base 的关系 |
| 9 | REFILL 纸箱照片 | 替换装 SKU（PP / 不锈钢 / 硅胶） | 真实外箱，含 REFILL 字样与条码；不要用产品渲染图代替 |
| 10 | 参数图 | 四款碗规格区 | 一张完整参数表（尺寸/容量/重量/材质/护理），单位 cm、ml、g；Lake 容量留空 |
| 11 | Boboli Garden Leash 主图 | `/products/boboli-garden-leash/` | 现有数据引用 `/products/1008854351651.webp`，仓库里没有这个文件（本轮扫描 101 页发现 1 个坏引用）。补一张该商品实拍，或确认后用同系列图替换；不要拿 harness 图冒充 leash |

## 交付格式

- 文件名：`<产品slug>-<用途>-<序号>.<ext>`，例如 `volcano-dog-bowl-dimensions-01.jpg`。
- 每张附一行来源：淘宝 item id / 品牌方文件 / 拍摄；不确定来源的不要交。
- 放进 `site-loop/loop-assets/incoming/v44/`，我在下一轮接进 source，不改现有已接图。
- 不要求一次交齐；先交 2/3/4/8 四项，能直接补上四款碗的规格与磁吸说明。

## 已接图对照（本轮，供 dsh 避免重复采集）

| 内容 | 文件 | 已接页面 |
|---|---|---|
| 替换装矩阵 | `N024-combo-set.png`、`N059-combo-set.png` | 四款碗 + 套装 |
| 护理卡 / 护理图标 | `N013-info.png`、`N066-info.png`（N066 备用） | 四款碗 + 套装 |
| 地貌：风蚀 / 巨石 / 火山 / 湖 | `N009`、`N031`、`N076`、`N060` | 对应产品页 |
| 底座特写：黄 / 灰 / 绿 / 紫 | `N094`、`N039`、`N004`、`N086` | 对应产品页 |
| REDUCE / RECYCLE | `N007-info.png` | Wind Erosion |
| 包装 | `N025`、`N057`、`N067`、`N054`、`N105` | 对应产品页 / 套装 |
| 替换装单图（不锈钢） | `N081-wind-erosion.jpg` | Volcano |
| 文案图 | `N092-giant-rock.jpg`、`N002-life.png` | Giant Rock / 套装 |
| 容量/尺寸对比 | `N097-info.png` | Wind Erosion |
| 生活场景 | `N005`、`N070`、`N107` | Lake / Volcano |
