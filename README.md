# 潜入的小站

个人主页，手写 HTML / CSS，托管在 GitHub Pages。

线上地址：<https://qianruawa.github.io/>

## 文件都在哪

```
index.html              首页（所有文字都在这里改）
404.html                404 页面
assets/
  style.css             样式（颜色变量在文件最上面）
  main.js               一点点交互：明暗切换、顶部导航高亮、模块布局、项目弹层、图片大图
  favicon.svg           网站图标
  images/
    avatar.png          头像（替换成自己的）
    wallpaper.jpg       壁纸（替换成自己的）
    gallery/            以后放游戏截图、角色图
```

## 怎么改

- **改名字 / 简介 / 项目 / 友链 / 关于**：打开 `index.html`，按中文注释找到对应区块，直接改文字。
- **导航**：顶部顺序是 主页 / 简介 / 项目 / 友链 / 图片 / 关于，分别对应页面里的 `id`；加新板块时导航和 `<section>` 两边一起加。
- **项目详情**：三张项目卡片可以点开，弹层文字在 `index.html` 底部的 `dlg-mod` / `dlg-game` / `dlg-wiki` 里。
- **友链**：在 `friends` 区块里复制一个 `<a class="friend">`，改 `href`、名字和一句话介绍。
- **图片**：在 `gallery` 区块里复制一个 `<figure class="shot">`，换图片和说明；点开就是大图。
- **换头像**：准备一张正方形图片，命名成 `avatar.png`，覆盖 `assets/images/avatar.png`（建议 512×512 以上）。
- **换壁纸**：准备一张横图，命名成 `wallpaper.jpg`，覆盖 `assets/images/wallpaper.jpg`（建议 1920×1080 以上）。
- **换主题色**：打开 `assets/style.css`，深色改最上面 `:root` 里的 `--accent` 和 `--accent-2`；浅色改 `:root[data-theme="light"]` 里对应变量。
- **改社交链接**：在 `index.html` 里找到 `socials` 那几行，改 `href`；想加邮箱就照着 B 站那行加一个 `mailto:` 链接。

## 顶部导航与模块布局

顶部是一条固定在页面顶端的导航，滚动时一直可见；滚到哪个模块，对应导航会自动变亮。

右上角的「布局」按钮可以调整右侧模块的顺序和显隐：

- **上移 / 下移**：调整模块前后顺序，改完立即生效。
- **隐藏**：先把这个模块收起来（导航里对应入口也会隐藏），想恢复再点「显示」。
- **恢复默认**：回到初始顺序，并显示全部模块。

这些改动只保存在当前浏览器（`localStorage` 键名 `qr-layout-v1`），换浏览器或清站点数据会回到默认。

如果想让**所有访客**都看到你的排版：

1. 调到满意后，在「布局」弹窗里点「复制配置」。
2. 打开 `assets/main.js`，用复制到的内容替换文件开头那段 `const DEFAULT_LAYOUT = { ... };`。
3. 提交、推送，Pages 更新后所有人都会用这个初始顺序。

可调模块的 id：`about`（简介）、`projects`（项目）、`friends`（友链）、`gallery`（图片）、`site`（关于这个站）。欢迎区（顶部大标题和侧边个人卡）是固定的，不参与排序。

## 明暗切换

顶部栏右侧有个按钮：深色时显示太阳，浅色时显示月亮，点一下切换。默认是深色。

刷新、关掉页面再打开，会记住上次的选择（存在浏览器的 `localStorage` 里，键名 `theme`）。换浏览器、无痕窗口或清了站点数据，会回到默认深色。

- 想改浅色的背景/文字颜色：改 `assets/style.css` 里 `:root[data-theme="light"]` 那一段。
- 想默认打开就是浅色：找到 `index.html` 和 `404.html` 开头的内联脚本，把 `var theme = "dark";` 改成 `var theme = "light";`。
- 想让它跟随系统（手机/电脑开浅色就浅色）：把那段内联脚本改成读 `matchMedia("(prefers-color-scheme: light)")`，有需要可以让我加。

> 图片格式要和后缀一致：把 `.jpg` 直接改名成 `.png` 不算换格式，有的浏览器会显示不出来。不确定的话用画图/截图工具另存为对应格式。

## 社交图标

头像下面的 GitHub、B 站现在是内联 SVG 图标：不用加载图标库，颜色会跟着明暗主题变化。

想加 QQ、邮箱或其他平台，按这个流程：

1. 找图标 SVG：看 [Simple Icons](https://simpleicons.org/)（品牌图标，CC0）、[Iconify](https://icon-sets.iconify.design/)、[Lucide](https://lucide.dev/icons/)（通用图标，如信件、链接），或 [iconfont](https://www.iconfont.cn/)（中文站，注意单个图标的授权）。
2. 在 `index.html` 的 `socials` 里复制一个 `<a class="social">...</a>`，改 `href`、`aria-label`、`title`。
3. 把里面的 `<svg>` 换成新图标的 `<svg>`，只保留 `viewBox`、`<path>`，用 `fill="currentColor"` 或 `stroke="currentColor"`，不要写死颜色，否则切换主题时不会变色。

QQ 和邮箱的参考写法（把 QQ 号 / 邮箱换成自己的再取消注释）：

```html
<!-- QQ -->
<a class="social" href="https://wpa.qq.com/msgrd?v=3&amp;uin=你的QQ号&amp;site=qq&amp;menu=yes"
   target="_blank" rel="noopener" aria-label="QQ" title="QQ">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673"></path>
  </svg>
</a>

<!-- 邮箱 -->
<a class="social" href="mailto:你的邮箱" aria-label="邮箱" title="邮箱">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
</a>
```

> 品牌图标（GitHub、B 站、QQ 等）的版权归各平台，放在个人主页用来链接自己的账号没问题，但不要改动标志或拿去做成自己的品牌。

## 项目详情 / 友链 / 图片

这三块都在 `index.html` 里，只改文字和链接，不用动 JS。

**项目详情弹层**：三个 `<dialog>` 在页面底部（`id="dlg-mod"`、`dlg-game`、`dlg-wiki`），改标题、列表和最后一句就行。卡片文字在 `projects` 区块；如果删掉某个弹层，记得把对应卡片上的 `data-dialog` 一起删。

**加友链**：复制这段放进 `friends` 容器：

```html
<a class="friend" href="https://example.com" target="_blank" rel="noopener">
  <span class="friend-name">朋友的站</span>
  <span class="friend-note">一句话介绍</span>
  <span class="friend-arrow" aria-hidden="true">↗</span>
</a>
```

空位是 `<div class="friend is-empty">`，不想留就整段删掉，网格会自动排列。

**加图片**：把图放进 `assets/images/gallery/`，再复制：

```html
<figure class="shot">
  <button class="shot-open" type="button" data-image="/assets/images/gallery/shot-01.jpg" data-caption="一句话说明">
    <img src="/assets/images/gallery/shot-01.jpg" alt="一句话说明" loading="lazy">
  </button>
  <figcaption>一句话说明</figcaption>
</figure>
```

图会按 16:10 裁切显示，点开看完整图。现在只支持图片，视频以后再说。

## 换完看不到更新？

GitHub Pages 会把页面和图片缓存约 10 分钟。刚同步完就刷新，浏览器很可能还在用旧文件。

- 电脑：按 `Ctrl + F5` 强制刷新（Mac 上 `Cmd + Shift + R`）
- 手机：用无痕窗口打开，或等 10 分钟左右再试
- 确认打开的是 <https://qianruawa.github.io/>，不是电脑里的本地文件

## 本地预览

在仓库目录运行：

```bash
python -m http.server 8765
```

然后打开 <http://127.0.0.1:8765/>。

## 发布

改完提交并推到 `main` 分支，GitHub Pages 会自动更新（通常一两分钟）：

```bash
git add index.html assets/style.css assets/main.js assets/images README.md
git commit -m "更新主页"
git push origin main
```

> 仓库里 `assets/fonts/` 下的字体文件目前没有被引用，别用 `git add -A` 一起提交（单个字体可能十几 MB）。要正式用字体时再单独处理授权和压缩。

## 还没填的

- 项目卡片的真实名称、介绍和链接
- 友链内容
- 图片画廊里的截图、角色图
- QQ / 邮箱图标（把要公开的地址发我就能加）
- 首页欢迎语和简介还可以继续改
