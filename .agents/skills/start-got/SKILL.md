---
name: start-got
description: 在 GGbod669/got 仓库启动或检查文件预览工具和重庆漫游示例。
---

在包含 `package.json` 和 `scripts/start.sh` 的 got 仓库根目录工作。

1. 检查端口 3000。如果已有本项目的 Vite 服务，直接复用。如果端口被其他服务占用，保留原服务并说明端口冲突。
2. 没有服务时，在持续运行的终端执行 `bash scripts/start.sh`。缺少依赖时脚本会先安装。
3. 用 `curl -fsS http://127.0.0.1:3000/` 和 `curl -fsS http://127.0.0.1:3000/chongqing/` 确认两个页面都能打开。
4. 提供当前云环境的 3000 端口 HTTP 预览地址。根路径是文件预览器，`/chongqing/` 是路线示例。
