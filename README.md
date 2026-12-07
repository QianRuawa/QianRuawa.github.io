# 潜入的小站

个人主页，手写 HTML / CSS，托管在 GitHub Pages。

线上地址：<https://qianruawa.github.io/>

## 文件都在哪

```
index.html              首页（所有文字都在这里改）
404.html                404 页面
assets/
  style.css             样式（颜色变量在文件最上面）
  main.js               一点点交互：年份、导航高亮
  favicon.svg           网站图标
  images/
    avatar.png          头像（替换成自己的）
    wallpaper.jpg       壁纸（替换成自己的）
    gallery/            以后放游戏截图、角色图
```

## 怎么改

- **改名字 / 简介 / 项目 / 友链 / 关于**：打开 `index.html`，按中文注释找到对应区块，直接改文字。
- **换头像**：把图片命名为 `avatar.png`，覆盖 `assets/images/avatar.png`（正方形，建议 512×512 以上）。
- **换壁纸**：把图片命名为 `wallpaper.jpg`，覆盖 `assets/images/wallpaper.jpg`（建议 1920×1080 以上）。
- **换主题色**：打开 `assets/style.css`，改最上面 `:root` 里的 `--accent` 和 `--accent-2`。
- **加 B 站 / 邮箱链接**：在 `index.html` 里找到 `<span class="social is-todo">`，换成 `<a class="social" href="你的链接">`。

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

- B 站主页、邮箱链接（`index.html` 里标了 `is-todo`）
- 项目卡片的真实名称、介绍和链接
- 友链内容
