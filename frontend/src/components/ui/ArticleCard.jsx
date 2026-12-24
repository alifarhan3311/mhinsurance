import { Link } from 'react-router-dom';
import { RESOURCES } from '../../content/resources.js';
import { readingMinutes } from '../../lib/articles.js';
import ArticleCover from './ArticleCover.jsx';

export default function ArticleCard({ article, headingLevel: Heading = 'h3' }) {
  return (
    <article className="group relative">
      <ArticleCover
        article={article}
        sizes="(min-width: 1024px) 30vw, calc(100vw - 2.5rem)"
        className="aspect-[3/2] overflow-hidden rounded-card"
      />
      <p className="mt-5 text-sm text-stone-600">
        {article.category}, {RESOURCES.minutes(readingMinutes(article.body))}
      </p>
      <Heading className="mt-2 text-heading">
        <Link
          to={`/resources/${article.slug}`}
          className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 text-stone-600">{article.excerpt}</p>
    </article>
  );
}
