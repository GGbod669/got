# got

在浏览器或本地 VS Code 中写代码、运行脚本和预览文件。开发容器包含 Python 3.12、Node.js 24、npm、GCC、G++、Make 和 Git。TypeScript、Vite 和 Prettier 使用仓库锁定的版本。

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=1496627384&ref=main)

## 在浏览器里开始

1. 点击上方按钮，选择 `main` 并创建 Codespace。已有环境可在 [Codespaces 列表](https://github.com/codespaces) 中重新打开。
2. 首次创建会运行 `npm run setup`，自动建立 Python 虚拟环境并安装 npm 依赖。
3. 在终端运行 `npm run dev`。在「端口 / Ports」面板找到 **3000**，点击浏览器图标。也可以选择「终端 → 运行任务 → 预览网页和文件」。

Codespaces 的用量计入所选账户。用完后可在 Codespaces 列表中停止环境。只需要查看和修改代码时，也可直接使用 [github.dev](https://github.dev/GGbod669/got)。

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
