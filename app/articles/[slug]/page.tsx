import { notFound } from 'next/navigation';
import Link from 'next/link';
import fs from 'node:fs/promises';
import path from 'node:path';

import { getArticleMeta, listArticles } from '../../../lib/articles';

type Params = { slug: string };

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const meta = await getArticleMeta(slug);
  return { title: meta?.title ?? slug };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const meta = await getArticleMeta(slug);
  if (!meta) notFound();

  // Dynamic import the MDX file. Next's MDX loader handles compilation.
  // We check the file exists first so we get a 404 instead of a 500.
  const filepath = path.join(process.cwd(), 'content', 'articles', `${slug}.mdx`);
  try {
    await fs.access(filepath);
  } catch {
    notFound();
  }
  const { default: MDX } = await import(`../../../content/articles/${slug}.mdx`);

  return (
    <article className="article">
      <Link href="/articles" className="back">
        ← Back to articles
      </Link>
      {meta.date ? <time>{meta.date}</time> : null}
      <h1>{meta.title}</h1>
      <MDX />
    </article>
  );
}
