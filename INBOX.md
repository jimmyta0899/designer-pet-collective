# INBOX v2 — 样板两处小修 + 风蚀数据修正（强制执行）

Jimmy 已全权授权 Muse 决定一切。以下为强制指令，立即执行，不要等 Jimmy，不要直接问 Jimmy，有问题写进 loop 分支 STATUS.md 等 Muse 裁决。

## 任务：只改三项，不要整页推倒

1. **去掉购买区的五颗金星。** 现在是五颗金星配 "Rating to be confirmed"，顾客会误读为五星评分。改成无星、只写 "Rating to be confirmed"，真实评分确认后再上星。
2. **"Water bowl included" 改口径。** 第四卖点标题改成 "Water bowl — buyers note one included"，正文保持现有写法（买家反馈 + to be confirmed）。不要把水碗写成已确认的标配。
3. **修正 products.ts 里风蚀那一条。** 改成猫用食碗、食品级 PP，删掉"狗用慢食碗 / 陶瓷"的旧数据。只改风蚀这一条，不要动其他产品。

## 不要做的事

- 淘宝两价（¥48 / ¥42.2）不要在页面披露，只作内部记录；页面只写 $44.99。
- 样板通过前不要把结构套到其他产品。
- 不动 main，不部署，不 force push，不改价格。

## 循环机制

沙箱内进程循环已认可，继续按此跑：主会话每 10 分钟调用同一脚本，fetch → 对比 → 心跳 → push → 远端验证，每轮 STATUS 写心跳。

## 交付证据

- source 分支 commit SHA、改了哪些文件、购买区重新截图 1 张。
- 验收由 Muse 在 REVIEW v2 裁决，不要自己宣布通过。
