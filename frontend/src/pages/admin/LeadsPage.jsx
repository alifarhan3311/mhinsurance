import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowUp } from 'lucide-react';
import LeadDrawer from '../../components/admin/LeadDrawer.jsx';
import { AdminHeading, Loaded, Pager, Tag, panel, td, th, toOptions } from '../../components/admin/parts.jsx';
import { FormError } from '../../components/forms/parts.jsx';
import { Button, Input, Select } from '../../components/ui/index.js';
import { ADMIN } from '../../content/admin.js';
import { SERVICES, getService } from '../../content/services.js';
import { useRequest } from '../../hooks/useRequest.js';
import { downloadLeads, fetchLeads } from '../../lib/adminApi.js';
import { formatDateTime } from '../../lib/dates.js';
import { Seo } from '../../lib/seo.jsx';

const text = ADMIN.leads;
const SEARCH_DELAY = 300; // ms
const serviceOptions = SERVICES.map(({ slug, name }) => ({ value: slug, label: name }));

function SortHeading({ field, label, query, onSort }) {
  const active = (query.sort ?? 'createdAt') === field;
  const ascending = query.order === 'asc';
  const Arrow = ascending ? ArrowUp : ArrowDown;
  return (
    <th className={th} aria-sort={active ? (ascending ? 'ascending' : 'descending') : 'none'}>
      <button
        type="button"
        title={text.sortBy(label)}
        onClick={() => onSort({ sort: field, order: active && !ascending ? 'asc' : 'desc' })}
        className="inline-flex items-center gap-1 hover:text-ink"
      >
        {label}
        {active && <Arrow aria-hidden="true" className="size-4" />}
      </button>
    </th>
  );
}

/** Lead list. With `type`, it shows only that kind, as on the quotes page. */
export default function LeadsPage({ title, basePath, type }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = Object.fromEntries(params);
  const [search, setSearch] = useState(query.search ?? '');
  const [exportError, setExportError] = useState('');
  const page = Number(query.page) || 1;
  const filters = { ...query, ...(type && { type }) };

  const update = (changes) => {
    const next = { ...query, page: '', ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)), {
      replace: true,
    });
  };

  useEffect(() => {
    if (search === (query.search ?? '')) return undefined;
    const timer = setTimeout(() => update({ search }), SEARCH_DELAY);
    return () => clearTimeout(timer);
  });

  const request = useRequest(
    (signal) => fetchLeads(filters, signal),
    JSON.stringify(filters),
  );
  const listPath = { pathname: basePath, search: params.toString() };
  const leadPath = (leadId) => ({ ...listPath, pathname: `${basePath}/${leadId}` });

  const exportCsv = () => {
    setExportError('');
    downloadLeads(filters).catch(() => setExportError(text.exportFailed));
  };
  const filter = (name) => ({
    label: text[name],
    value: query[name] ?? '',
    onChange: (event) => update({ [name]: event.target.value }),
  });

  return (
    <>
      <Seo title={title} noindex />
      <AdminHeading title={title}>
        <Button variant="secondary" onClick={exportCsv}>
          {text.export}
        </Button>
      </AdminHeading>
      <FormError>{exportError}</FormError>

      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          type="search"
          label={text.search}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="sm:col-span-2"
        />
        <Select
          {...filter('status')}
          placeholder={ADMIN.common.any}
          options={toOptions(ADMIN.statuses)}
        />
        <Select
          {...filter('priority')}
          placeholder={ADMIN.common.any}
          options={toOptions(ADMIN.priorities)}
        />
        <Select {...filter('service')} placeholder={ADMIN.common.any} options={serviceOptions} />
        {!type && (
          <Select
            {...filter('type')}
            placeholder={ADMIN.common.any}
            options={toOptions(ADMIN.types)}
          />
        )}
        <Input type="date" {...filter('from')} />
        <Input type="date" {...filter('to')} />
      </div>

      <Loaded request={request}>
        {({ items, total, pages }) => (
          <>
            <div className="mb-3 flex items-center gap-4 text-slate-600">
              <p role="status">{total ? text.count(total) : text.empty}</p>
              {params.size > 0 && (
                <button
                  type="button"
                  className="underline underline-offset-4"
                  onClick={() => {
                    setSearch('');
                    setParams({}, { replace: true });
                  }}
                >
                  {text.clear}
                </button>
              )}
            </div>
            {items.length > 0 && (
              <div className={`${panel} overflow-x-auto`}>
                <table className="w-full min-w-[44rem] border-collapse">
                  <thead className="border-b border-ink/15">
                    <tr>
                      <SortHeading
                        field="lastName"
                        label={text.columns.name}
                        query={query}
                        onSort={update}
                      />
                      <th className={th}>{text.columns.services}</th>
                      <SortHeading
                        field="score"
                        label={text.columns.priority}
                        query={query}
                        onSort={update}
                      />
                      <SortHeading
                        field="status"
                        label={text.columns.status}
                        query={query}
                        onSort={update}
                      />
                      <SortHeading
                        field="createdAt"
                        label={text.columns.received}
                        query={query}
                        onSort={update}
                      />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {items.map((lead) => (
                      <tr
                        key={lead._id}
                        onClick={() => navigate(leadPath(lead._id))}
                        className="cursor-pointer hover:bg-brand-50"
                      >
                        <td className={td}>
                          <Link
                            to={leadPath(lead._id)}
                            onClick={(event) => event.stopPropagation()}
                            className="font-medium underline-offset-4 hover:underline"
                          >
                            {lead.firstName} {lead.lastName}
                          </Link>
                          <p className="text-sm text-slate-600">{lead.phone || lead.email}</p>
                        </td>
                        <td className={`${td} text-sm`}>
                          {lead.services
                            .map((slug) => getService(slug)?.name ?? slug)
                            .join(', ') || ADMIN.types[lead.type]}
                        </td>
                        <td className={td}>
                          <Tag kind={lead.priority}>{ADMIN.priorities[lead.priority]}</Tag>
                        </td>
                        <td className={td}>
                          <Tag kind={lead.status}>{ADMIN.statuses[lead.status]}</Tag>
                        </td>
                        <td className={`${td} whitespace-nowrap text-sm`}>
                          {formatDateTime(lead.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <Pager page={page} pages={pages} onChange={(next) => update({ page: String(next) })} />
          </>
        )}
      </Loaded>

      {id && (
        <LeadDrawer
          key={id}
          id={id}
          onClose={() => navigate(listPath)}
          onChange={request.reload}
        />
      )}
    </>
  );
}
