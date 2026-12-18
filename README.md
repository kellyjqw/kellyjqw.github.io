# 个人网站 · Personal site

Astro 搭建、中英双语、push 即部署到 GitHub Pages。

## 日常使用

```bash
npm run dev                                  # 本地预览 http://localhost:4321
npm run new -- my-post-slug zh               # 新建一篇（zh / en / both）
git add . && git commit -m "new post" && git push   # 发布
```

## 写文章

文章在 `src/content/posts/zh/` 和 `src/content/posts/en/`，同名文件互为翻译（只写一种语言也可以）。

```yaml
---
title: 标题
description: 一句话简介
date: 2026-12-17
tags: [标签1, 标签2]
draft: true             # 草稿：本地能看到，线上不发布。写完删掉这行
---
```

- 论文分析可以加 `paper:`（title / authors / venue / url），文章顶部会显示论文卡片
- 项目展示可以加 `project:`（repo / demo / stack / status）
- 数学公式：`$行内$`、`$$块级$$`
- 想在文章里放组件，把后缀改成 `.mdx`
- 图片放 `public/images/`，用 `![说明](/images/xxx.png)` 引用

## 改个人信息

- 名字、照片、小档案、currently、做过的东西、联系方式：`src/config.ts`
- 首页自我介绍：`src/about/zh.md`、`src/about/en.md`
- 界面文字：`src/i18n/ui.ts`
- 颜色：`src/styles/global.css` 顶部的变量
- 网站图标：`public/favicon.svg`
