---
title: 项目展示：这个网站本身
description: 一个中英双语、会自己部署、还有可以拖着玩的贴纸的个人网站。
date: 2026-12-05
tags: [astro, 设计, 建站]
draft: true
project:
  repo: https://github.com/kellyjqw/kellyjqw.github.io
  stack: [Astro, TypeScript, CSS, GitHub Actions]
  status: 持续更新中
---

> **示例文章**：展示项目页的样子——顶部是项目信息卡片（技术栈、仓库、Demo 链接）。

## 起因

一直想有个地方把零散的笔记、读过的论文和做过的项目收拢起来。

## 设计上的小心思

- **贴纸风格**：粗描边 + 硬阴影，卡片微微歪着，鼠标放上去会“立正”
- **四种颜色**：每个栏目一个颜色，一眼就知道在看什么
- **首页的 emoji 可以拖** —— 去试试

## 技术细节

双语路由是用 Astro 的动态路由 `[lang]` 实现的，同名文件自动关联成翻译：

```ts
export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}
```

## 下一步

- [ ] 评论区
- [ ] 全文搜索
- [ ] 每篇文章自动生成分享图
