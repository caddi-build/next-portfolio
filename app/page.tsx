import Link from 'next/link';

import { ContactForm } from '../components/contact-form';
import { listArticles } from '../lib/articles';

export default async function HomePage() {
  const articles = (await listArticles()).slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>Your Name</h1>
        <p>
          One-line bio. You&apos;re a designer / engineer / writer based in Somewhere. Replace this
          with the real version — your AI agent will keep the deploy going.
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="projects">
          <article className="project">
            <h3>Project One</h3>
            <p>A short description of what it is and why it matters.</p>
          </article>
          <article className="project">
            <h3>Project Two</h3>
            <p>Another thing you&apos;ve shipped recently.</p>
          </article>
          <article className="project">
            <h3>Project Three</h3>
            <p>Something you&apos;re especially proud of.</p>
          </article>
        </div>
      </section>

      <section>
        <h2>Recent writing</h2>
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
        <p style={{ marginTop: '1rem' }}>
          <Link href="/articles">See all articles →</Link>
        </p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <ContactForm />
      </section>
    </>
  );
}
