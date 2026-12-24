import { Link } from 'react-router-dom';
import { AdminHeading, Loaded, Tag, panel, td, th } from '../../components/admin/parts.jsx';
import { Button } from '../../components/ui/index.js';
import { ADMIN } from '../../content/admin.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchAllArticles } from '../../lib/adminApi.js';
import { formatDay } from '../../lib/dates.js';
import { Seo } from '../../lib/seo.jsx';

const text = ADMIN.articles;

export default function ArticlesPage() {
  const request = useRequest(fetchAllArticles, 'articles');
  return (
    <>
      <Seo title={ADMIN.pages.articles} noindex />
      <AdminHeading title={ADMIN.pages.articles}>
        <Button to="/admin/articles/new">{text.new}</Button>
      </AdminHeading>
      <Loaded request={request}>
        {({ items }) =>
          items.length === 0 ? (
            <p className="text-slate-600">{text.empty}</p>
          ) : (
            <div className={`${panel} overflow-x-auto`}>
              <table className="w-full min-w-[40rem] border-collapse">
                <thead className="border-b border-ink/15">
                  <tr>
                    {Object.values(text.columns).map((label) => (
                      <th key={label} className={th}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {items.map((article) => (
                    <tr key={article._id}>
                      <td className={td}>
                        <Link
                          to={`/admin/articles/${article._id}`}
                          className="font-medium underline underline-offset-4"
                        >
                          {article.title}
                        </Link>
                      </td>
                      <td className={td}>{article.category}</td>
                      <td className={td}>
                        <Tag kind={article.status}>{text.statuses[article.status]}</Tag>
                      </td>
                      <td className={`${td} whitespace-nowrap`}>{formatDay(article.updatedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </Loaded>
    </>
  );
}
