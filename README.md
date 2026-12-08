# 潜入的小站

个人主页，手写 HTML / CSS，托管在 GitHub Pages。

线上地址：<https://qianruawa.github.io/>

## 文件都在哪

```
index.html              首页（所有文字都在这里改）
404.html                404 页面
assets/
  style.css             样式（颜色变量在文件最上面）
  main.js               一点点交互：明暗切换、年份、导航高亮
  favicon.svg           网站图标
  images/
    avatar.png          头像（替换成自己的）
    wallpaper.jpg       壁纸（替换成自己的）
    gallery/            以后放游戏截图、角色图
```

## 怎么改

- **改名字 / 简介 / 项目 / 友链 / 关于**：打开 `index.html`，按中文注释找到对应区块，直接改文字。
- **换头像**：准备一张正方形图片，命名成 `avatar.png`，覆盖 `assets/images/avatar.png`（建议 512×512 以上）。
- **换壁纸**：准备一张横图，命名成 `wallpaper.jpg`，覆盖 `assets/images/wallpaper.jpg`（建议 1920×1080 以上）。
- **换主题色**：打开 `assets/style.css`，深色改最上面 `:root` 里的 `--accent` 和 `--accent-2`；浅色改 `:root[data-theme="light"]` 里对应变量。
- **改社交链接**：在 `index.html` 里找到 `socials` 那几行，改 `href`；想加邮箱就照着 B 站那行加一个 `mailto:` 链接。

## 明暗切换

头像卡片右上角有个按钮：深色时显示太阳，浅色时显示月亮，点一下切换。默认是深色。

刷新、关掉页面再打开，会记住上次的选择（存在浏览器的 `localStorage` 里，键名 `theme`）。换浏览器、无痕窗口或清了站点数据，会回到默认深色。

- 想改浅色的背景/文字颜色：改 `assets/style.css` 里 `:root[data-theme="light"]` 那一段。
- 想默认打开就是浅色：找到 `index.html` 和 `404.html` 开头的内联脚本，把 `var theme = "dark";` 改成 `var theme = "light";`。
- 想让它跟随系统（手机/电脑开浅色就浅色）：把那段内联脚本改成读 `matchMedia("(prefers-color-scheme: light)")`，有需要可以让我加。

> 图片格式要和后缀一致：把 `.jpg` 直接改名成 `.png` 不算换格式，有的浏览器会显示不出来。不确定的话用画图/截图工具另存为对应格式。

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
git add -A
git commit -m "更新主页"
git push origin main
```

## 还没填的

- 项目卡片的真实名称、介绍和链接
- 友链内容
- 邮箱（想放的话）
