import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPostsSorted, getPostDate, getPostExcerpt, getPostUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getAllPostsSorted();
  return rss({
    title: 'protokolleditionen.eu – Arbeitskreis Digitale Protokolleditionen',
    description: 'Aktuelle Mitteilungen und Termine des Arbeitskreises Digitale Protokolleditionen.',
    site: context.site ?? 'https://www.protokolleditionen.eu',
    customData: '<language>de-de</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: getPostDate(post),
      description: getPostExcerpt(post, 320),
      link: getPostUrl(post),
      categories: post.data.categories ?? ['Aktuelles'],
    })),
  });
}
