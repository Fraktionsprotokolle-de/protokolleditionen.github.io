import {
  formatDateDE,
  getAllPostsSorted,
  getPostDate,
  getPostExcerpt,
  getPostUrl,
  stripMarkdown,
} from '../lib/posts';

export async function GET() {
  const posts = await getAllPostsSorted();
  const items = posts.map((post) => ({
    title: post.data.title,
    url: getPostUrl(post),
    date: formatDateDE(getPostDate(post)),
    categories: post.data.categories ?? ['Aktuelles'],
    excerpt: getPostExcerpt(post, 220),
    content: stripMarkdown(post.body ?? ''),
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
