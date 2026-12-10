# INBOX v101 — Pet：品牌页全部 3 秒短视频都拿掉 + 删 $7.99 假海绵（累计重述 v100）

## 背景

- Jimmy 2026-12-11 05:17：品牌页步骤区（One base. Four landscapes. / STEP 01 Set the base）的视频也是 3 秒，问整改到底做了没有。
- 实话：v99 验收清单上的项（四碗、筛选、假套装、结账、页脚）都过了，但品牌页这几段 3 秒视频当时没在验收清单里，漏了。刚实测：品牌页上就两段短视频，全是 3 秒——`/motion/brand-cubes.mp4`（3.5 秒，两个 R 盒子）+ `/motion/step-02-open.mp4`（3.0 秒，步骤演示）。91 秒 How to use 正片是好的。
- 本版把 v100 的两件原样保留，再加一段：步骤区的 3 秒视频也拿掉。

## 任务 1：删品牌页 3 秒开箱视频（v100 原样）

- 删 `/brands/rowrowland/` 上播 `/motion/brand-cubes.mp4` 的 video 元素和资源引用（另有 .webm 同名文件，一起清）。
- 不许动 91 秒 "How to use" 正片（rowrowland-film.mp4）和步骤文字。

## 任务 2：删 $7.99 Landform Cleaning Sponge，只留 $14.99 RRL 海绵（v100 原样）

- 删产品 Landform Cleaning Sponge（slug `landform-cleaning-sponge`，$7.99）：产品数据、Designer Dog Bowls 分类、sitemap、相关推荐里的链接全部清掉。
- 旧 URL `/products/landform-cleaning-sponge/` 做 301 重定向到 `/products/rrl-wool-felt-sponge/`。
- 留 RRL Wool-Felt Sponge（$14.99）作为全站唯一的海绵，不动它的价格、文案和图。
- 上线后核：旧链接跳到 RRL 海绵页；分类页从 10 件变 9 件，只剩一块海绵；sitemap 里没有 landform-cleaning-sponge。

## 任务 3：删步骤区的 3 秒视频（新增）

- 删 `/brands/rowrowland/` 步骤区里的 video 元素：播 `/motion/step-02-open.mp4`（另有 .webm 同名文件，一起清）的那段，aria-label 是 "Set the base demonstration"。
- 先在步骤组件源码里查一遍还有没有别的 `/motion/step-*.mp4` 引用，有就全清——品牌页上不许再有任何 3 秒视频。
- 保留 6 条步骤文字（01 Set the base / 02 Snap on a bowl / 03 Fill and serve / 04 Wipe with the sponge / 05 Swap the module / 06 Store it flat）和 91 秒 How to use 正片。
- 上线后核：品牌页只剩 91 秒正片这一段视频；6 条步骤文字都在；正片能播。

## 交付

- 部署到 production（source 分支），构建通过后回执：每次改动的 commit、三项核对（品牌页无 3 秒视频、旧海绵链接重定向且分类 9 件、91 秒正片能播）。
