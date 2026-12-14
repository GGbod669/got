# 在 got 里开始工作

这是一个 Markdown 文件的实时预览。修改 `preview/start.md` 并保存，页面会自动更新。

## 试试示例

点击右上角的「山城漫游 ↗」，选几个重庆景点，调整顺序后下载路线。你可以在 `examples/chongqing.py` 修改景点信息，再运行 `python3 examples/chongqing.py` 更新页面。

## 预览文件

点击右上角的 **打开文件**，也可以一次拖入多个文件。选择文件名切换内容。支持 Markdown、HTML、JSON、代码、图片、PDF 和浏览器支持的音视频。

## 开发网页

编辑 `preview/index.html`、`style.css` 或 `main.ts`。要试验独立页面，可以新建 `preview/local/demo.html`，在当前网址后加 `local/demo.html` 打开它。

## 运行代码

在仓库根目录打开终端，试试这两行命令。

```bash
.venv/bin/python examples/hello.py
node examples/hello.js
```

想编译 C++？打开 `examples/hello.cpp`，在 VS Code 中选择「终端 → 运行任务 → 编译并运行当前 C++ 文件」。
