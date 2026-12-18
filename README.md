# GuYu's Blog (`guyu421.github.io`)

基于 [Astro](https://astro.build/) + [AstroPaper](https://github.com/satnaing/astro-paper) 构建的个人博客。

## 分支说明

- `source`：博客源码分支（配置、模板与 Markdown 文章）
- `main`：GitHub Pages 部署分支（由 GitHub Actions 自动构建发布）

## 本地开发

```bash
npm install
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

## 常用配置

- 站点信息、社交链接与功能开关：`astro-paper.config.ts`
- 文章目录：`src/content/posts/`
- 关于页面：`src/content/pages/about.md`
- 自动部署工作流：`.github/workflows/deploy.yml`
