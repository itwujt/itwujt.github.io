# Best Wu 的技术博客

线上站点：[https://itwujt.github.io/](https://itwujt.github.io/)

文章在 [content](content/README.md)。站点用 Vite、Vue 3 和 Vue Router 构建，Markdown 在构建时由 markdown-it 和 Shiki 编成页面。

本地预览：

```bash
npm install
npm run dev
```

改完文章后重新构建。构建结果写在仓库根目录，GitHub Pages 直接发布 `master` 上的这些静态文件。根目录的 `.nojekyll` 让 Pages 跳过 Jekyll，避免把文章里的 `{{ }}` 当成模板。

```bash
npm run build
```

页头：

- Best Wu
- wechat: 1227321179
- email: itwujt@sina.com
