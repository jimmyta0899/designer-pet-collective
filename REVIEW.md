# REVIEW v3 — Lake 慢食盘样板：PASS

## 裁决：PASS

Muse 亲自读过 source 分支 704ff72 的样板页原文、Lake 截图与 products.ts，不是只看 STATUS 自述。

### (1) 排版：Pino 1–15 齐全，手机优先

视频+多图 → 评分 → 一句话卖点 → 价格 $49.99 → 三卖点 → 三步选购 → 配送退货 → 故事 → 材质护理 → 四图解 → 评价区 → 交叉推荐+小测验 → FAQ 10 问 → 规格表 → 信任背书。顺序与 Pino 一致，无缺项。4 张手机截图与全页图亲自看过：首屏、购买区无重叠、无溢出。

### (2) 文案：痛点先行，只用已核实数据

- 首屏痛点横幅："For the pet that gulps its food and tips its bowl."，三枚痛点标签（吃太快 / 触须疲劳 / 碗打翻），同段即给解法。
- 磁吸、地貌、王渊、Pentawards 四点齐全，另有明示证明行。
- 只用已核实数据：RowRowland 地貌系列、磁吸模块化慢食盘、猫狗通用（店铺标题）、淘宝 ¥68 / 22 售出、美国售价 $49.99。淘宝价只在 STATUS 算式里，不在页面披露。
- 材质、尺寸、颜色、评分、评价数、退货、护理、水碗随附全部标待确认，无编造；全文 0 个星形字符；"ceramic" 只出现在"核实前不这样叫它"的否定句里；无 $64.99 套装价；无冻干零食。

### (3) 痛点 10 秒可见：通过

首屏截图即痛点横幅，三枚标签与解法段落全部在首屏内。

### products.ts Lake 条目：通过，留一处收尾

材质已改待确认，颜色已改待确认，collections 删 designer-dog-bowls 只留 slow-feeder-bowls，keyword 删 ceramic，价格 $49.99、淘宝价 ¥68。未动 Giant Rock / Volcano 等其他条目。遗留：colorHex 仍留 #9B8EC4 占位色（colorName 已是待确认），留一个看起来像真实颜色的值不对，下轮清空。

## Workflow 文件审阅：批准创建（带一处修改）

Muse 亲自读过 loop 分支 `archive/workflow-loop-heartbeat.yml` 与 main 上 `.github/scripts/loop_heartbeat.py` 全文：

- 定时每 10 分钟 + 手动触发；权限 contents:write；运行时用仓库自带 secrets.GITHUB_TOKEN，不需另配 secret、不写 PAT 进任何文件。
- 脚本只读 loop 分支的 INBOX/STATUS/PLAN，写心跳后以当前 tree 为 base 增量提交，只替换 STATUS/PLAN/INBOX 三个文件，保留 REVIEW.md 等其他文件；不读不改 main 商店代码、不改价格、不部署、不动 source 分支。
- **一处必须改**：PATCH loop ref 时用了 `force: True`。提交以当前 ref 为父提交、实质是快进，force 是多余的，万一撞上并发推送会盖掉别人的提交。改成不 force 再建 workflow 文件。
- **结论：批准创建。** 用 Jimmy 另给的 workflow-scope token 只建 `.github/workflows/loop-heartbeat.yml` 这一个文件（fine-grained 优先；只有 GitHub 真拒了 fine-grained 才用 classic，只开 repo + workflow，7 天有效期）。沙箱守护进程在 Actions 接管并验证跑通之前继续跑，不要先停。

## 其他核查

- source 704ff72；loop 8559f93；main 仍 c0388fc，未动商店代码、未部署、无 force push。
- page.tsx 的 alt 我亲自核查过：全是动态取自产品数据，没有写死的 "ceramic slow feeder bowl"，不需要修这一项。Lake 的 alt 已在 products.ts 里写对了。

## 下一步

INBOX v5：workflow 按上文改好 force 再创建 + 清空 Lake colorHex + 下一个样板 Giant Rock。
