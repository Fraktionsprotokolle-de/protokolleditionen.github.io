import { getCollection, type CollectionEntry } from 'astro:content';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

let mdProcessorPromise: ReturnType<typeof createMarkdownProcessor> | null = null;
function getMarkdownProcessor() {
  if (!mdProcessorPromise) {
    mdProcessorPromise = createMarkdownProcessor();
  }
  return mdProcessorPromise;
}

export type PostEntry = CollectionEntry<'posts'>;

const FILENAME_RE = /^(\d{4})-(\d{2})-(\d{2})-(.+)$/;

export function getPostDate(post: PostEntry): Date {
  if (post.data.date) return post.data.date;
  const match = post.id.match(FILENAME_RE);
  if (match) {
    return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0));
  }
  return new Date(0);
}

/**
 * Erzeugt exakt den bisherigen Jekyll-Permalink (`permalink: pretty`):
 * /:categories/:year/:month/:day/:title/
 */
export function getPostSlug(post: PostEntry): string {
  const match = post.id.match(FILENAME_RE);
  const cats = (post.data.categories ?? ['Aktuelles']).map((c) => c.toLowerCase());
  if (match) {
    const [, year, month, day, titleSlug] = match;
    return [...cats, year, month, day, titleSlug].join('/');
  }
  const d = getPostDate(post);
  const year = String(d.getUTCFullYear());
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return [...cats, year, month, day, post.id].join('/');
}

export function getPostUrl(post: PostEntry): string {
  return `/${getPostSlug(post)}/`;
}

export function formatDateDE(date: Date): string {
  const formatted = new Intl.DateTimeFormat('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  }).format(date);
  // Geschütztes Leerzeichen zwischen Tag und Monatsname
  return formatted.replace(/^(\d+\.)\s+/, '$1\u00A0');
}

export function formatShortDateDE(date: Date): string {
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  }).format(date);
}

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function stripMarkdown(raw: string): string {
  return raw
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getPostExcerpt(post: PostEntry, maxLength = 340): string {
  const body = post.body ?? '';
  const hasMore = body.includes('<!--more-->');
  const rawPart = hasMore ? body.split('<!--more-->')[0] : body;
  const plain = stripMarkdown(rawPart);
  if (hasMore && plain.length <= 520) {
    return plain;
  }
  if (plain.length <= maxLength) {
    return plain;
  }
  const truncated = plain.slice(0, maxLength).replace(/\s+\S*$/, '');
  return `${truncated}\u00A0…`;
}

export async function getPostExcerptHtml(post: PostEntry): Promise<string> {
  const body = (post.body ?? '').trim();
  let rawExcerpt: string;

  if (body.includes('<!--more-->')) {
    rawExcerpt = body.split('<!--more-->')[0].trim();
  } else {
    const blocks = body.split(/\r?\n\r?\n+/).filter((b) => b.trim().length > 0);
    const chosen: string[] = [];
    let len = 0;
    for (const block of blocks) {
      chosen.push(block);
      len += stripMarkdown(block).length;
      if (len >= 260 || chosen.length >= 2) break;
    }
    rawExcerpt = chosen.join('\n\n');
  }

  const processor = await getMarkdownProcessor();
  const { code } = await processor.render(rawExcerpt);
  return code;
}

export async function getAllPostsSorted(): Promise<PostEntry[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => {
    const diff = getPostDate(b).getTime() - getPostDate(a).getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}
