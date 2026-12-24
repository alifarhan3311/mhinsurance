import clsx from 'clsx';
import { ADMIN } from '../../content/admin.js';
import { Button } from '../ui/index.js';

export function AdminHeading({ title, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl">{title}</h1>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

/** Shows loading and error states, then calls `children` with the data. */
export function Loaded({ request, children }) {
  const { data, error, loading, reload } = request;
  if (data) return <div aria-busy={loading}>{children(data)}</div>;
  if (loading) return <p role="status">{ADMIN.common.loading}</p>;
  return (
    <div role="alert">
      <p>{error && ADMIN.common.loadFailed}</p>
      <Button variant="secondary" className="mt-3" onClick={reload}>
        {ADMIN.common.retry}
      </Button>
    </div>
  );
}

const TAG_TONES = {
  high: 'bg-gold/25 text-ink',
  new: 'bg-brand text-white',
  requested: 'bg-gold/25 text-ink',
  confirmed: 'bg-brand text-white',
  published: 'bg-brand-50 text-brand-600',
  won: 'bg-brand-50 text-brand-600',
};

/** `kind` picks the colour, and `children` is the text. */
export function Tag({ kind, children }) {
  return (
    <span
      className={clsx(
        'inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-sm',
        TAG_TONES[kind] ?? 'bg-ink/5 text-ink',
      )}
    >
      {children}
    </span>
  );
}

export function Pager({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="mt-4 flex items-center gap-3 text-sm">
      <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        {ADMIN.common.previous}
      </Button>
      <p>{ADMIN.common.page(page, pages)}</p>
      <Button variant="secondary" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        {ADMIN.common.next}
      </Button>
    </div>
  );
}

export const toOptions = (labels) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

export const panel = 'rounded-control border border-ink/15 bg-white';
export const th = 'px-4 py-3 text-left text-sm font-medium text-slate-600';
export const td = 'px-4 py-3 align-top';
