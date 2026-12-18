import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // 文件放在 src/content/posts/zh/xxx.md 或 en/xxx.md
  // 同名文件 = 同一篇文章的中/英文版本
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // 分类先不用了；以后想分类可以在这里重新启用
    category: z.enum(['technical', 'personal']).optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // 论文分析专用（可选）
    paper: z
      .object({
        title: z.string(),
        authors: z.string(),
        venue: z.string().optional(),
        url: z.string().url().optional(),
      })
      .optional(),
    // 项目展示专用（可选）
    project: z
      .object({
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
        stack: z.array(z.string()).default([]),
        status: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { posts };
