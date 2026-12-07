# QR's Workshop

潜入（QianRuawa）的个人网站：游戏设计 Wiki、Mod 作品与笔记。

纯静态站点，手写 HTML / CSS / 一点点 JavaScript，没有构建步骤。托管在 GitHub Pages：
<https://qianruawa.github.io>

## 目录结构

```
.
├── index.html                     首页
├── 404.html                       404 页
├── assets/
│   ├── site.css                   全站样式（配色变量在最顶部）
│   ├── site.js                    配色切换、移动端菜单、滚动动画、终端打字、时钟
│   └── favicon.svg                站点图标
├── wiki/
│   ├── index.html                 Wiki 目录
│   ├── _template.html             文档模板（不要直接改，复制走）
│   ├── meta/how-this-wiki-works.html
│   └── method/gdd-outline.html
├── mods/index.html                Mod 展架
├── notes/
│   ├── index.html                 笔记列表
│   └── 2026-12-08-hello-workshop.html
└── about/index.html               关于
```

## 本地预览

在仓库根目录运行任意静态服务器，然后打开 <http://localhost:8000>：

```bash
python -m http.server 8000
```

直接双击 `index.html` 不行：页面用的是 `/assets/...` 这种根路径链接。

## 加一篇 Wiki 文档

1. 复制 `wiki/_template.html` 到对应目录（`world/` `systems/` `levels/` `numbers/` `method/` `meta/` 之一）。
2. 文件名用小写英文加连字符，例如 `systems/combat-loop.html`。
3. 打开文件，替换所有【方括号】占位内容。
4. 在 `wiki/index.html` 的文档列表里加一条 `<a class="doc-item" data-cat="分类" ...>`：
   `data-cat` 填对应的分类 id（`world` `systems` `levels` `numbers` `method` `meta`），左侧分类链接会自动过滤列表。
5. 同时把左侧分类的计数 +1。
6. 本地预览确认后再提交。

左侧分类是可以点的：点「世界观」只显示 `data-cat="world"` 的文档，点「全部文档」恢复。
某分类暂时没有文档时会显示 `#doc-empty` 那句提示，加文档或删提示都在 `wiki/index.html` 里改。

## 加一条笔记

1. 复制 `notes/2026-12-08-hello-workshop.html`，改名成 `notes/YYYY-MM-DD-slug.html`。
2. 改标题、日期和正文。
3. 在 `notes/index.html` 的 `<ul class="notes">` 里加一行 `<li class="note-row">`。

## 加一件 Mod 作品

1. 截图放到 `assets/img/mods/`，文件名用英文。
2. 在 `mods/index.html` 里把一张 `.slot` 空展架替换成作品卡片（可参考 `.card` 的写法）。
3. 有独立介绍页的话，放到 `mods/<slug>/index.html`。

## 改配色 / 字体

全部变量都在 `assets/site.css` 顶部的 `:root`（深色）和 `[data-theme="light"]`（浅色）里。
改 `--amber` 就换了主色；改 `--sans` / `--mono` 就换了字体。

## 部署

推送到 `main` 分支后，GitHub Pages 会在一两分钟内自动更新。
仓库根目录的 `.nojekyll` 用来关闭 Jekyll 处理，保证 `_template.html` 这类下划线开头的文件也能被访问。

## 约定

- 站内链接统一用根路径（`/wiki/...`），不要写相对路径。
- 文件名不要用中文和空格，中文标题写在页面内容里。
- 每篇文档标状态：草案 / 修订 / 定稿。
