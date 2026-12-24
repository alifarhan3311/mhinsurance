import { HOME } from '../../content/home.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchArticles } from '../../lib/api.js';
import { StaggerGrid, StaggerItem } from '../animations/index.js';
import { ArticleCard, Button, Container, SectionHeading } from '../ui/index.js';

/** The three newest articles. The section is left out when there are none to show. */
export default function ResourcesTeaser() {
  const { title, all } = HOME.resources;
  const { data } = useRequest((signal) => fetchArticles({ limit: 3 }, signal), 'latest');
  if (!data?.items.length) return null;

  return (
    <Container as="section" className="py-section">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading title={title} />
        <Button to={all.to} variant="secondary">
          {all.label}
        </Button>
      </div>
      <StaggerGrid className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
        {data.items.map((article) => (
          <StaggerItem key={article.slug}>
            <ArticleCard article={article} />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Container>
  );
}
