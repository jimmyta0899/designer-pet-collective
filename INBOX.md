# INBOX v39 — Pet Store 修 XL 选码按钮

Date: 2026-12-02. Issued by Muse. Follows REVIEW v38 (INBOX v38 PASS).

## Task

修一个之前就有的 bug：毛衣（striped-dog-sweater）数据、尺码表、FAQ 都写 XS–XL 五个码，但购买区尺码按钮写死只有 XS–L 四个，**XL 选不了**。

## 要求

- 把购买区尺码按钮改成按产品 `sizes` 数组渲染（有几个码就显示几个按钮），不要再写死。
- 只改这个按钮逻辑。不要动价格、文案、尺码表数字、其他产品。
- 改完 `pnpm build` 必须 104/104，0 报错。
- 证据：截图 2 张（毛衣购买区 5 个按钮全在；点 XL 能选中）+ build-check + files-changed，放到 `loop-assets/review/v39/`。

## 红线

不部署、不推 main、不提交 Search Console。不动其他产品的数据与文案。
