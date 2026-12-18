---
title: 从零搭一个会自己部署的博客
description: 用 Astro + GitHub Pages 搭个人网站的完整记录：内容结构、双语路由，以及 push 一下就上线的自动部署。
date: 2026-12-17
tags: [astro, github-actions, 建站]
draft: true
---

> 这是一篇**示例文章**，用来展示技术博客的排版效果。把 `draft: true` 改成 `false`（或删掉这行）它就会被发布。

## 为什么选 Astro

我想要的东西很简单：

1. 用 **Markdown** 写文章，不想碰数据库
2. 页面要快，最好默认零 JavaScript
3. 能写数学公式和代码高亮

Astro 刚好三样都满足。

## 内容是怎么组织的

每篇文章就是一个 Markdown 文件，放在语言对应的文件夹里：

```text
src/content/posts/
├── zh/
│   └── hello-world.md   ← 中文版
└── en/
    └── hello-world.md   ← 英文版（同名 = 同一篇的翻译）
```

文件开头的 frontmatter 定义元信息：

```yaml
---
title: 文章标题
description: 一句话简介
date: 2026-12-17
tags: [astro, 建站]
---
```

## 自动部署

在 `.github/workflows/deploy.yml` 里配置好 GitHub Actions 之后，每次 `git push` 都会自动构建并发布：

```bash
git add .
git commit -m "new post"
git push   # 等一分钟，网站就更新了
```

| 步骤 | 做了什么 | 耗时 |
| --- | --- | --- |
| install | 安装依赖 | ~20s |
| build | 生成静态页面 | ~10s |
| deploy | 发布到 Pages | ~15s |

---

就这么多！下一篇想写写怎么给网站加评论区。
