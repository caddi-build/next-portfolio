import Link from 'next/link';

import { listArticles } from '../../lib/articles';

export const metadata = {
  title: 'Articles',
};

export default async function ArticlesPage() {
  const articles = await listArticles();

  return (
    <section>
      <h2>Articles</h2>
      <div className="archive">
        {articles.map((a) => (
          <article key={a.slug}>
            {a.date ? <time>{a.date}</time> : null}
            <h3>
              <Link href={`/articles/${a.slug}`}>{a.title}</Link>
            </h3>
            <p>{a.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
