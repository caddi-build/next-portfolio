// Reads MDX articles from `content/articles/*.mdx`. Each article exports
// a `meta` object plus its default rendered MDX content.

import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
};

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');

export async function listArticles(): Promise<ArticleMeta[]> {
  const files = await fs.readdir(ARTICLES_DIR);
  const articles = await Promise.all(
    files
      .filter((f) => f.endsWith('.mdx'))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(ARTICLES_DIR, file), 'utf-8');
        const { data } = matter(raw);
        return {
          slug: file.replace(/\.mdx$/, ''),
          title: String(data.title ?? file),
          description: String(data.description ?? ''),
          date: String(data.date ?? ''),
        };
      }),
  );
  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticleMeta(slug: string): Promise<ArticleMeta | null> {
  try {
    const raw = await fs.readFile(path.join(ARTICLES_DIR, `${slug}.mdx`), 'utf-8');
    const { data } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ''),
      date: String(data.date ?? ''),
    };
  } catch {
    return null;
  }
}
