# got

在浏览器或本地 VS Code 中写代码、运行脚本和预览文件。开发容器包含 Python 3.12、Node.js 24、npm、GCC、G++、Make 和 Git。TypeScript、Vite 和 Prettier 使用仓库锁定的版本。

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=1496627384&ref=main)

## 在浏览器里开始

1. 点击上方按钮，选择 `main` 并创建 Codespace。已有环境可在 [Codespaces 列表](https://github.com/codespaces) 中重新打开。
2. 首次创建会运行 `npm run setup`，自动建立 Python 虚拟环境并安装 npm 依赖。
3. 在终端运行 `npm run dev`。在「端口 / Ports」面板找到 **3000**，点击浏览器图标。也可以选择「终端 → 运行任务 → 预览网页和文件」。

Codespaces 的用量计入所选账户。用完后可在 Codespaces 列表中停止环境。只需要查看和修改代码时，也可直接使用 [github.dev](https://github.dev/GGbod669/got)。

## 试一试「山城漫游」

运行 `npm run dev` 后，点击首页的「山城漫游 ↗」，也可以直接打开预览地址下的 `/chongqing/`。先选一个主题，点击加号添加地点，再用箭头调整路线，最后下载文本清单。你的选择保存在当前浏览器中。

- **改数据**。打开 [examples/chongqing.py](examples/chongqing.py)，把李子坝的停留时间从 30 改成 45，再运行 `python3 examples/chongqing.py`。点击「恢复推荐」，三站的总时长会从 2 小时 45 分钟变为 3 小时。
- **改页面**。[preview/chongqing/main.ts](preview/chongqing/main.ts) 读取 Python 生成的 JSON，处理筛选、排序和下载。编辑同目录的 `style.css` 可以修改样式。
- **只开示例**。如果没有运行其他预览服务，可以运行 `npm run demo`。它会重新生成数据，在 3000 端口直接显示路线页。

## 在 Codex 云环境中使用

把仓库设为 `GGbod669/got`，HTTP 预览端口设为 `3000`。安装脚本可以填写以下内容，兼容从仓库根目录或工作区启动。

```bash
if [ -f scripts/setup.sh ]; then
  bash scripts/setup.sh
else
  bash /workspace/got/scripts/setup.sh
fi
```

启动技能可选用 [start-got](.agents/skills/start-got/SKILL.md)。如果配置面板提供的是文字输入框，可以直接填入以下指令。

> 在 got 仓库根目录检查 3000 端口。若本项目已启动，复用现有服务。若端口空闲，在持续运行的终端中执行 `bash scripts/start.sh`。验证根路径和 `/chongqing/` 后提供两个 HTTP 预览链接。如果其他项目占用该端口，保留原服务并报告冲突。


## 预览文件

| 需求 | 操作 |
| --- | --- |
| 打开电脑上的文件 | 在预览页点击「打开文件」或拖入多个文件。文件留在浏览器中，刷新后清空列表。 |
| 浏览 Markdown、HTML、JSON | 在「查看预览」和「查看源码」之间切换。文本文件最大 2 MB，建议使用 UTF-8。 |
| 查看图片、PDF、音视频 | 使用浏览器自带的查看器。可播放的格式取决于浏览器。 |
| 预览仓库里的 Markdown | 在 VS Code 打开文件，然后按 `Ctrl+Shift+V`，macOS 使用 `⌘+Shift+V`。 |
| 编辑网页并实时刷新 | 修改 `preview/index.html`、`preview/style.css` 或 `preview/main.ts`，保存后查看预览页。 |

通过文件选择器打开的 HTML 只显示静态内容。要运行包含脚本、样式和相对路径资源的网页，把可信的网页放在 `preview/local/` 里，例如 `preview/local/demo.html`，然后在预览地址打开 `/local/demo.html`。本地开发默认地址为 <http://127.0.0.1:3000/>。

`preview/local/` 默认被 Git 忽略。开发服务器运行时，能访问该端口的人也能看到这个目录的内容。建议保留端口的私有可见性，密钥和私密文件请放在 `preview/` 之外。

## 运行示例

以下命令在仓库根目录执行。Python 包可以用 `.venv/bin/python -m pip install 包名` 安装。

```bash
.venv/bin/python examples/hello.py
node examples/hello.js

mkdir -p build
g++ -std=c++20 -Wall -Wextra examples/hello.cpp -o build/hello
./build/hello
```

打开 C++ 文件后也可以使用「终端 → 运行任务 → 编译并运行当前 C++ 文件」。TypeScript 示例在 `preview/main.ts`。

| 命令 | 用途 |
| --- | --- |
| `npm run check` | 检查 TypeScript 类型和 Python、JavaScript 示例语法 |
| `npm run build` | 构建预览页，生成到 `dist/` |
| `npm run format` | 用 Prettier 整理前端代码和 JavaScript 示例 |
| `npm run dev -- --port 5173` | 本地 3000 端口被占用时改用 5173 |

## 在自己的电脑上使用

- **VS Code + Docker**。安装 Dev Containers 扩展，克隆并打开仓库，然后在命令面板执行 `Dev Containers: Reopen in Container`。首次安装自动完成。
- **直接运行**。在 Linux、macOS 或 WSL 下准备 Python 3.12（含 venv）、Node.js 24 和 npm。运行 C++ 示例还需要 G++。

```bash
git clone https://github.com/GGbod669/got.git
cd got
npm run setup
npm run dev
```
