---
author: guyu421
pubDatetime: 2026-12-18T11:00:00+08:00
title: 欢迎来到 GuYu's Blog：博客搭建与写作指南
featured: true
draft: false
tags:
  - 博客
  - Astro
  - 指南
description: 个人博客正式上线，本文介绍本站的技术架构、写作规范以及自动化部署流程。
---

欢迎来到 **GuYu's Blog**！这是本站的第一篇文章，用来记录博客的搭建方案，同时也作为日后发布新文章的快速参考指南。

## 技术栈与特性

本站基于现代静态站点生成器 [Astro](https://astro.build/) 与专业开源博客主题 [AstroPaper](https://github.com/satnaing/astro-paper) 构建，主要特性包括：

- **极速加载**：纯静态 HTML 输出，零冗余客户端脚本，首屏渲染极快。
- **专注阅读**：干净克制的排版、自适应明暗主题（右上角一键切换）与响应式布局。
- **全文检索**：构建时自动生成 [Pagefind](https://pagefind.app/) 静态搜索索引，无需第三方搜索服务。
- **完整内容体系**：支持标签分类、时间归档、文章目录（TOC）、RSS 订阅与站点地图（Sitemap）。

## 如何发布新文章

所有博客文章存放在 `source` 分支的 `src/content/posts/` 目录下，支持 `.md` 与 `.mdx` 格式。

新建一个 Markdown 文件，顶部添加如下 Frontmatter 即可：

```yaml title="src/content/posts/my-first-post.md"
---
author: guyu421
pubDatetime: 2026-12-18T12:00:00+08:00
title: 你的文章标题
featured: false
draft: false
tags:
  - 技术
  - 笔记
description: 一句话概括文章内容，会显示在文章列表和 SEO 摘要中。
---

在这里开始撰写正文内容……
```

> [!TIP]
> 将 `draft: true` 设为草稿后，文章在本地预览可见，但不会出现在线上构建结果中。

## 自动化部署流程

本仓库采用双分支结构，兼顾源码管理与 GitHub Pages 稳定访问：

1. **`source` 分支**：存放博客源码、配置（`astro-paper.config.ts`）与所有 Markdown 文章。
2. **`main` 分支**：存放构建生成的纯静态网站产物，直接由 GitHub Pages 对外提供访问。

每次向 `source` 分支提交更新后，GitHub Actions（`.github/workflows/deploy.yml`）会自动安装依赖、执行 `npm run build` 并将产物部署到 `main` 分支，无需手动构建。

> [!NOTE]
> 你也可以直接在 GitHub 网页端切换到 `source` 分支在线新增或编辑 Markdown 文章，保存后约 1–2 分钟即可自动上线。
