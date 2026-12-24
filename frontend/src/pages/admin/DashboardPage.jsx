import { Link } from 'react-router-dom';
import { AdminHeading, Loaded, Tag, panel } from '../../components/admin/parts.jsx';
import { ADMIN } from '../../content/admin.js';
import { getService } from '../../content/services.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchStats } from '../../lib/adminApi.js';
import { formatDateTime } from '../../lib/dates.js';
import { Seo } from '../../lib/seo.jsx';

const text = ADMIN.dashboard;

function Panel({ title, children }) {
  return (
    <section className={`${panel} p-5`}>
      <h2 className="mb-4 font-sans font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default function DashboardPage() {
  const request = useRequest(fetchStats, 'stats');
  return (
    <>
      <Seo title={ADMIN.pages.dashboard} noindex />
      <AdminHeading title={ADMIN.pages.dashboard} />
      <Loaded request={request}>
        {({ byStatus, byService, weeks, recent }) => {
          const most = Math.max(1, ...byService.map(({ count }) => count));
          return (
            <div className="grid gap-4 xl:grid-cols-2">
              <Panel title={text.thisWeek}>
                <p className="font-display text-5xl">{weeks.thisWeek}</p>
                <p className="mt-1 text-slate-600">{text.lastWeek(weeks.lastWeek)}</p>
              </Panel>
              <Panel title={text.byStatus}>
                <ul className="flex flex-wrap gap-x-8 gap-y-4">
                  {byStatus.map(({ status, count }) => (
                    <li key={status}>
                      <Link to={`/admin/leads?status=${status}`} className="group">
                        <span className="block font-display text-3xl">{count}</span>
                        <span className="text-slate-600 group-hover:underline">
                          {ADMIN.statuses[status]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel title={text.recent}>
                {recent.length === 0 && <p className="text-slate-600">{text.empty}</p>}
                <ul className="divide-y divide-ink/10">
                  {recent.map((lead) => (
                    <li key={lead._id}>
                      <Link
                        to={`/admin/leads/${lead._id}`}
                        className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 hover:underline"
                      >
                        <span className="font-medium">
                          {lead.firstName} {lead.lastName}
                        </span>
                        <Tag kind={lead.status}>{ADMIN.statuses[lead.status]}</Tag>
                        <span className="ml-auto text-sm text-slate-600">
                          {formatDateTime(lead.createdAt)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {recent.length > 0 && (
                  <Link to="/admin/leads" className="mt-3 inline-block underline underline-offset-4">
                    {text.allLeads}
                  </Link>
                )}
              </Panel>
              <Panel title={text.topServices}>
                {byService.length === 0 && <p className="text-slate-600">{text.empty}</p>}
                <ul className="grid gap-3">
                  {byService.map(({ service, count }) => (
                    <li key={service}>
                      <p className="flex justify-between">
                        {getService(service)?.name ?? service}
                        <span className="tabular-nums">{count}</span>
                      </p>
                      <div aria-hidden="true" className="mt-1 h-1.5 rounded-full bg-ink/5">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{ width: `${(count / most) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          );
        }}
      </Loaded>
    </>
  );
}
