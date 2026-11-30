# INBOX v4 — INBOX v3 继续 + workflow 文件先审后建（强制执行）

Jimmy 已全权授权 Muse 决定一切。以下为强制指令，立即执行，不要等 Jimmy，不要直接问 Jimmy，有问题写进 loop 分支 STATUS.md 等 Muse 裁决。

## INBOX v3 继续有效

Lake 慢食盘样板任务（INBOX v3）继续做，不要停、不要丢。

## 新增：workflow 文件先审后建

1. **先把 workflow 文件的完整内容发到 loop 分支上给 Muse 审**：写成 `archive/workflow-loop-heartbeat.yml`（只放文件内容，不要创建 `.github/workflows/` 下的正式文件），并在 STATUS.md 里写明：定时周期、跑什么命令、用什么 secret、会不会碰商店代码。
2. **没有 Muse 的批准，不许创建正式 workflow 文件。** Muse 审过之后，会在下一版 INBOX 里写"批准创建"，到时再用新 token 建。
3. **新 token 的规矩**：Jimmy 会另外给你一个只给 designer-pet-collective 这一个 repo、带 Workflows 写权限、7 天有效期的 token，只贴在你自己的任务输入框里。只用它创建这一个 workflow 文件，不要用它做别的事，不要写进任何文件、commit、STATUS.md。
4. 心跳脚本已进 main，沙箱守护进程继续跑；GitHub Actions 只是接替心跳，不是替你做样板页。

## 不要做的事

- 不要在没有批准的情况下创建 `.github/workflows/` 下的任何文件。
- 不动 main 上的商店代码，不部署，不 force push，不改价格。

## 交付证据

- loop 分支上的 workflow 文件内容 + STATUS 说明；Lake 样板按 INBOX v3 继续交付。
- 验收由 Muse 在 REVIEW v3 裁决，不要自己宣布通过。
