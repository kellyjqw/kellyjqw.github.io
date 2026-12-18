import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang, Category } from './ui';

export type Post = CollectionEntry<'posts'>;

/** id 形如 "zh/my-post" → { lang: 'zh', slug: 'my-post' } */
export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export async function getPosts(lang: Lang, category?: Category) {
  const all = await getCollection('posts', (p) => {
    if (import.meta.env.PROD && p.data.draft) return false;
    if (splitId(p.id).lang !== lang) return false;
    return category ? p.data.category === category : true;
  });
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(p: Post) {
  const { lang, slug } = splitId(p.id);
  return `${import.meta.env.BASE_URL}${lang}/posts/${slug}/`;
}

/** 阅读时长（分钟）：中文约 400 字/分钟，英文约 220 词/分钟 */
export function readingMinutes(body: string | undefined) {
  const text = body ?? '';
  const cjk = (text.match(/[一-鿿]/g) ?? []).length;
  const words = text.replace(/[一-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

/** 2026.12.10 */
export function formatDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}

export function url(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
