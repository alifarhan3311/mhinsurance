import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard, ArticleCover, Button, Card, Container } from '../components/ui/index.js';
import Markdown from '../components/ui/Markdown.jsx';
import { IMAGES } from '../content/images.js';
import { META } from '../content/pages.js';
import { RESOURCES } from '../content/resources.js';
import { useRequest } from '../hooks/useRequest.js';
import { fetchArticle } from '../lib/api.js';
import { formatDate, readingMinutes } from '../lib/articles.js';
import { articleJsonLd } from '../lib/jsonLd.js';
import { Seo, absoluteUrl } from '../lib/seo.jsx';
import NotFoundPage from './NotFoundPage.jsx';

const socialImage = (cover) => {
  if (!cover) return '/social-card.jpg';
  return cover.startsWith('photo:') ? IMAGES[cover.slice(6)]?.webp.lg : cover;
};

function ShareLinks({ article }) {
  const [copied, setCopied] = useState(false);
  const url = absoluteUrl(`/resources/${article.slug}`);
  const encoded = encodeURIComponent(url);
  const { email, facebook, linkedin, copy } = RESOURCES.shareLinks;
  const style = 'underline underline-offset-4 hover:text-ink';

  return (
    <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-ink/15 py-5">
      <p className="font-medium">{RESOURCES.share}</p>
      <a href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encoded}`} className={style}>
        {email}
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
        target="_blank"
        rel="noreferrer"
        className={style}
      >
        {facebook}
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noreferrer"
        className={style}
      >
        {linkedin}
      </a>
      <button
        type="button"
        className={style}
        onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}
      >
        {copy}
      </button>
      <span role="status" className="text-sm text-stone-600">
        {copied && RESOURCES.copied}
      </span>
    </div>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const { data, error, loading, reload } = useRequest((signal) => fetchArticle(slug, signal), slug);

  if (loading) {
    return (
      <Container className="pb-24 pt-36">
        <Seo {...META.resources} noindex />
        <p role="status">{RESOURCES.loading}</p>
      </Container>
    );
  }
  if (error?.response?.status === 404) return <NotFoundPage />;
  if (error) {
    return (
      <Container className="pb-24 pt-36" role="alert">
        <Seo {...META.resources} noindex />
        <h1 className="text-title">{RESOURCES.loadFailed}</h1>
        <Button variant="secondary" className="mt-6" onClick={reload}>
          {RESOURCES.retry}
        </Button>
      </Container>
    );
  }

  const { article, related } = data;
  const image = socialImage(article.coverImage);
  return (
    <>
      <Seo
        title={article.seo?.title || article.title}
        description={article.seo?.description || article.excerpt}
        type="article"
        image={image}
        jsonLd={[articleJsonLd(article, image)]}
      />
      <article>
        <Container className="pt-32 lg:pt-36">
          <Link to="/resources" className="text-sm underline underline-offset-4">
            {RESOURCES.back}
          </Link>
          <h1 className="mt-8 max-w-[20ch] text-display">{article.title}</h1>
          <p className="mt-6 text-stone-600">
            {article.category}, {formatDate(article.publishedAt)},{' '}
            {RESOURCES.minutes(readingMinutes(article.body))}
          </p>
          <ArticleCover
            article={article}
            priority
            className="mt-10 aspect-[3/2] overflow-hidden rounded-panel lg:aspect-[21/9]"
          />
        </Container>
        <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_20rem] lg:gap-24 lg:py-24">
          <div>
            <Markdown>{article.body}</Markdown>
            <p className="mt-12 max-w-[68ch] text-sm text-stone-600">{RESOURCES.disclaimer}</p>
            <ShareLinks article={article} />
          </div>
          <Card as="aside" tone="brand" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-heading">{RESOURCES.ctaTitle}</h2>
            <p className="mt-3 text-stone-600">{RESOURCES.ctaBody}</p>
            <Button to={RESOURCES.ctaTo} className="mt-6">
              {RESOURCES.ctaLabel}
            </Button>
          </Card>
        </Container>
      </article>
      {related.length > 0 && (
        <Container as="section" className="pb-section">
          <h2 className="text-title">{RESOURCES.related}</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ArticleCard article={item} />
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
