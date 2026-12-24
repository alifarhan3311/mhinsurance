import { useState } from 'react';
import clsx from 'clsx';
import { AdminHeading, Loaded, Tag, panel } from '../../components/admin/parts.jsx';
import { FormError } from '../../components/forms/parts.jsx';
import { Button } from '../../components/ui/index.js';
import { ADMIN } from '../../content/admin.js';
import { getService } from '../../content/services.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchAppointments, serverMessage, updateAppointment } from '../../lib/adminApi.js';
import {
  formatDay,
  formatMonth,
  formatTime,
  isoDay,
  monthGrid,
  shiftMonth,
} from '../../lib/dates.js';
import { Seo } from '../../lib/seo.jsx';

const text = ADMIN.appointments;

// What staff can do next from each status, as `[new status, label]`.
const ACTIONS = {
  requested: [
    ['confirmed', text.confirm],
    ['cancelled', text.cancel],
  ],
  confirmed: [
    ['completed', text.complete],
    ['cancelled', text.cancel],
  ],
  completed: [['confirmed', text.reopen]],
  cancelled: [['requested', text.reopen]],
};

function AppointmentRow({ appointment, onUpdate, busy }) {
  const { name, email, phone, service, requestedAt, status, notes } = appointment;
  return (
    <li className="flex flex-wrap items-start gap-x-6 gap-y-3 p-4">
      <div className="w-36">
        <p className="font-medium">{formatDay(requestedAt)}</p>
        <p className="tabular-nums text-slate-600">{formatTime(requestedAt)}</p>
      </div>
      <div className="min-w-52 flex-1">
        <p className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{name}</span>
          <Tag kind={status}>{text.statuses[status]}</Tag>
        </p>
        {service && <p className="text-slate-600">{getService(service)?.name}</p>}
        <p className="flex flex-wrap gap-x-4 text-sm">
          {phone && (
            <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="underline underline-offset-4">
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="underline underline-offset-4">
              {email}
            </a>
          )}
        </p>
        {notes && <p className="mt-2 whitespace-pre-wrap text-sm">{notes}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {ACTIONS[status].map(([next, label]) => (
          <Button
            key={next}
            variant={next === 'confirmed' ? 'primary' : 'secondary'}
            disabled={busy}
            onClick={() => onUpdate(appointment._id, { status: next })}
          >
            {label}
          </Button>
        ))}
      </div>
    </li>
  );
}

function Calendar({ month, items }) {
  const byDay = {};
  items.forEach((item) => {
    (byDay[isoDay(item.requestedAt)] ??= []).push(item);
  });
  const today = isoDay(new Date());

  return (
    <div className={`${panel} overflow-x-auto`}>
      <table className="w-full min-w-[46rem] table-fixed border-collapse">
        <thead>
          <tr>
            {text.weekdays.map((day) => (
              <th key={day} className="border-b border-ink/15 p-2 text-left text-sm font-medium">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(month).map((week, index) => (
            <tr key={index}>
              {week.map((day, weekdayIndex) => (
                <td
                  key={weekdayIndex}
                  className={clsx(
                    'h-28 border border-ink/10 p-2 align-top',
                    !day && 'bg-cream-100',
                  )}
                >
                  {day && (
                    <time
                      dateTime={day}
                      aria-current={day === today ? 'date' : undefined}
                      className={clsx(
                        'inline-grid size-7 place-items-center rounded-full text-sm tabular-nums',
                        day === today && 'bg-ink text-cream',
                      )}
                    >
                      {Number(day.slice(8))}
                    </time>
                  )}
                  <ul className="mt-1 grid gap-1">
                    {(byDay[day] ?? []).map(({ _id, name, requestedAt, status }) => (
                      <li
                        key={_id}
                        title={text.statuses[status]}
                        className={clsx(
                          'rounded px-1.5 py-0.5 text-sm',
                          status === 'confirmed' && 'bg-brand-50',
                          status === 'requested' && 'bg-gold/25',
                          status === 'completed' && 'bg-ink/5',
                          status === 'cancelled' && 'text-slate-600 line-through',
                        )}
                      >
                        <span className="tabular-nums">{formatTime(requestedAt)}</span> {name}
                        <span className="sr-only">, {text.statuses[status]}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AppointmentsPage() {
  const [view, setView] = useState('list');
  const [month, setMonth] = useState(() => isoDay(new Date()).slice(0, 7));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const request = useRequest(
    (signal) =>
      fetchAppointments({ from: `${month}-01`, to: `${shiftMonth(month, 1)}-01` }, signal),
    month,
  );

  const onUpdate = async (id, changes) => {
    setBusy(true);
    setError('');
    try {
      await updateAppointment(id, changes);
      request.reload();
    } catch (failure) {
      setError(serverMessage(failure, ADMIN.common.saveFailed));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Seo title={ADMIN.pages.appointments} noindex />
      <AdminHeading title={ADMIN.pages.appointments}>
        <div role="group" aria-label={text.view} className="flex rounded-control bg-ink/5 p-1">
          {['list', 'calendar'].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={view === name}
              onClick={() => setView(name)}
              className={clsx('min-h-9 rounded-lg px-4', view === name && 'bg-white shadow-sm')}
            >
              {text[name]}
            </button>
          ))}
        </div>
      </AdminHeading>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h2 className="mr-2 min-w-44 text-2xl">{formatMonth(month)}</h2>
        <Button
          variant="secondary"
          aria-label={text.previousMonth}
          onClick={() => setMonth(shiftMonth(month, -1))}
        >
          {ADMIN.common.previous}
        </Button>
        <Button
          variant="secondary"
          onClick={() => setMonth(isoDay(new Date()).slice(0, 7))}
        >
          {text.today}
        </Button>
        <Button
          variant="secondary"
          aria-label={text.nextMonth}
          onClick={() => setMonth(shiftMonth(month, 1))}
        >
          {ADMIN.common.next}
        </Button>
      </div>
      <p className="mb-4 text-sm text-slate-600">{text.note}</p>
      <FormError>{error}</FormError>

      <Loaded request={request}>
        {({ items }) => {
          if (view === 'calendar') return <Calendar month={month} items={items} />;
          if (!items.length) return <p className="text-slate-600">{text.empty}</p>;
          return (
            <ul className={`${panel} divide-y divide-ink/10`}>
              {items.map((appointment) => (
                <AppointmentRow
                  key={appointment._id}
                  appointment={appointment}
                  onUpdate={onUpdate}
                  busy={busy}
                />
              ))}
            </ul>
          );
        }}
      </Loaded>
    </>
  );
}
