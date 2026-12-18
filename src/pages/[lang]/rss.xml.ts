import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { langs, ui, type Lang } from '../../i18n/ui';
import { getPosts, postUrl } from '../../i18n/posts';
import { SITE } from '../../config';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const posts = await getPosts(lang);
  return rss({
    title: `${SITE.name} (${lang})`,
    description: ui[lang]['site.description'],
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: postUrl(p),
      categories: [p.data.category, ...p.data.tags],
    })),
  });
}
