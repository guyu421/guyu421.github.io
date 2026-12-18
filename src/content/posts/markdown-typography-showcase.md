---
author: guyu421
pubDatetime: 2026-12-18T10:30:00+08:00
title: Markdown 排版与代码块功能示例
featured: false
draft: false
tags:
  - Markdown
  - 排版
  - 示例
description: 展示本博客支持的 Markdown 语法、代码语法高亮、Callout 提示框、表格与目录导航效果。
---

本文用于展示博客内置的排版样式与扩展功能，方便写作时查阅语法。当你开始创作自己的内容后，可以随时删除或替换本文。

## 代码高亮与文件名标注

博客内置 Shiki 语法高亮，自动适配浅色与深色两套配色，并支持在代码块顶部显示文件名：

```ts title="src/utils/greet.ts"
interface Author {
  name: string;
  site: string;
}

export function greet(author: Author): string {
  return `Welcome to ${author.name}'s blog at ${author.site}`;
}

console.log(greet({ name: "guyu421", site: "https://guyu421.github.io" }));
```

还支持行内 Diff 高亮，非常适合技术博客中的代码变更对比：

```js title="example.js"
function calculateTotal(items) {
  let total = 0; // [!code --]
  for (const item of items) total += item.price; // [!code --]
  return items.reduce((sum, item) => sum + item.price, 0); // [!code ++]
}
```

## Callout 提示框

内置 Obsidian 风格的 Callout 语法，让文章重点更加清晰：

> [!NOTE]
> 这是一条 **Note** 提示框，适合补充背景信息或设计说明。

> [!TIP]
> 这是一条 **Tip** 提示框，适合分享实用技巧或最佳实践。

> [!WARNING]
> 这是一条 **Warning** 提示框，适合提醒需要注意的潜在坑点。

## 响应式表格

| 功能模块 | 实现方案 | 说明 |
| --- | --- | --- |
| 静态生成 | Astro 7 | 零客户端 JS 开销，极速首屏 |
| 样式系统 | Tailwind CSS v4 | 原子化样式与原生明暗主题变量 |
| 站内搜索 | Pagefind | 离线静态全文索引，支持中文检索 |
| 代码高亮 | Shiki | 支持文件标题、行高亮与 Diff 对比 |

## 引用与列表

> 好的写作工具应当退居幕后，让思想和文字成为唯一的主角。

- 支持有序列表、无序列表与任务清单
- 支持文章内自动生成目录导航（TOC）
- 支持通过 `astro-paper.config.ts` 一键自定义站点信息、分页与社交链接
