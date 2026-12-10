# INBOX v100 — Pet：删品牌页 3 秒开箱视频 + 删 $7.99 假海绵（只留 $14.99 RRL 海绵）

## 背景

- Jimmy 2026-12-11 05:06 实测两点：① RowRowland 品牌页上有一段 3 秒的开箱视频（两个人举着两个 R 盒子，0:03），问它表达什么；② $7.99 的 Landform Cleaning Sponge 根本没有这个产品，删了。
- v99 整站整改已验收通过（REVIEW v63 = PASS），这两件是验收后新发现的收尾问题，最高优先做完。

## 任务 1：删品牌页 3 秒开箱视频

- 删 `/brands/rowrowland/` 上那段 3 秒视频：播的是 `/motion/brand-cubes.mp4`（两个灰色 R 盒子，0:03，带播放控件）。把这个 video 元素和它的资源引用一起拿掉。
- 不许动 91 秒的 "How to use" 正片（rowrowland-live-91s）和步骤演示视频（steps-video）。
- 上线后核：品牌页上不再有任何 3 秒视频，91 秒正片还在、能播。

## 任务 2：删 $7.99 Landform Cleaning Sponge，只留 $14.99 RRL 海绵

- 删产品 Landform Cleaning Sponge（slug `landform-cleaning-sponge`，$7.99）：产品数据、Designer Dog Bowls 分类、sitemap、相关推荐里的链接全部清掉。
- 它的 URL `/products/landform-cleaning-sponge/` 做 301 重定向到存活的海绵页 `/products/rrl-wool-felt-sponge/`。
- 留 RRL Wool-Felt Sponge（$14.99）作为全站唯一的海绵，不动它的价格、文案和图。
- 上线后核：旧链接跳到 RRL 海绵页；分类页从 10 件变 9 件，只剩一块海绵；sitemap 里没有 landform-cleaning-sponge。

## 交付

- 部署到 production（source 分支），构建通过后回执：两次提交的 commit、每次改动的核对（品牌页无 3 秒视频、旧海绵链接重定向、分类 9 件）。
