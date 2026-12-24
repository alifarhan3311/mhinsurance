import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ADMIN } from '../../content/admin.js';
import { getService } from '../../content/services.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchLead, fetchUsers, serverMessage, updateLead } from '../../lib/adminApi.js';
import { formatDateTime } from '../../lib/dates.js';
import { FormError } from '../forms/parts.jsx';
import { Button, Select, Textarea } from '../ui/index.js';
import { Loaded, Tag, toOptions } from './parts.jsx';

const text = ADMIN.leads;

function Rows({ title, rows }) {
  const filled = rows.filter(([, value]) => value !== undefined && value !== null && value !== '');
  if (!filled.length) return null;
  return (
    <section className="border-t border-ink/15 py-5">
      <h3 className="mb-3 font-sans font-medium">{title}</h3>
      <dl className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-x-4 gap-y-2">
        {filled.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-slate-600">{label}</dt>
            <dd className="whitespace-pre-wrap break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function LeadDetails({ lead, onChange }) {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const users = useRequest(fetchUsers, 'users');
  const { fields } = text;

  const save = async (changes) => {
    setSaving(true);
    setError('');
    try {
      onChange(await updateLead(lead._id, changes));
      return true;
    } catch (failure) {
      setError(serverMessage(failure, ADMIN.common.saveFailed));
      return false;
    } finally {
      setSaving(false);
    }
  };

  const addNote = async (event) => {
    event.preventDefault();
    if (note.trim() && (await save({ note }))) setNote('');
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 pb-5">
        <Tag kind={lead.priority}>
          {text.priority}: {ADMIN.priorities[lead.priority]}
        </Tag>
        {lead.phone && (
          <Button href={`tel:${lead.phone.replace(/[^+\d]/g, '')}`} variant="secondary">
            {lead.phone}
          </Button>
        )}
        {lead.email && (
          <Button href={`mailto:${lead.email}`} variant="secondary">
            {lead.email}
          </Button>
        )}
      </div>

      <div className="grid gap-4 pb-5 sm:grid-cols-2">
        <Select
          label={text.status}
          options={toOptions(ADMIN.statuses)}
          value={lead.status}
          disabled={saving}
          onChange={(event) => save({ status: event.target.value })}
        />
        <Select
          label={text.assignedTo}
          placeholder={text.unassigned}
          options={(users.data?.items ?? []).map(({ id, name }) => ({ value: id, label: name }))}
          value={lead.assignedTo?._id ?? ''}
          disabled={saving || !users.data}
          onChange={(event) => save({ assignedTo: event.target.value })}
        />
      </div>
      <FormError>{error}</FormError>

      <Rows
        title={text.submission}
        rows={[
          [fields.type, ADMIN.types[lead.type]],
          [fields.received, formatDateTime(lead.createdAt)],
          [fields.services, lead.services.map((slug) => getService(slug)?.name ?? slug).join('\n')],
          ...Object.entries(lead.details ?? {}).map(([key, value]) => [fields[key] ?? key, value]),
          ...['ageBracket', 'employmentStatus', 'city', 'province'].map((key) => [
            fields[key],
            lead[key],
          ]),
          [fields.smoker, lead.smoker === undefined ? '' : lead.smoker ? text.yes : text.no],
          [fields.preferredContact, lead.preferredContact],
          [fields.preferredTime, lead.preferredTime],
          [fields.message, lead.message],
          [fields.page, lead.source?.page],
          [fields.referrer, lead.source?.referrer],
          ...Object.entries(lead.source?.utm ?? {}),
        ]}
      />
      <Rows
        title={text.consent}
        rows={[
          [fields.consentText, lead.consent.text],
          [fields.consentAt, formatDateTime(lead.consent.at)],
          [fields.consentIp, lead.consent.ip],
        ]}
      />

      <section className="border-t border-ink/15 py-5">
        <h3 className="mb-3 font-sans font-medium">{text.notes}</h3>
        {lead.notes.length === 0 && <p className="text-slate-600">{text.noNotes}</p>}
        <ol className="grid gap-4">
          {[...lead.notes].reverse().map((entry) => (
            <li key={entry._id} className="border-l-2 border-brand pl-4">
              <p className="whitespace-pre-wrap">{entry.body}</p>
              <p className="mt-1 text-sm text-slate-600">
                {entry.by?.name ?? text.formerUser}, {formatDateTime(entry.at)}
              </p>
            </li>
          ))}
        </ol>
        <form onSubmit={addNote} className="mt-5 grid gap-3">
          <Textarea
            label={text.addNote}
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          <Button type="submit" disabled={saving || !note.trim()} className="justify-self-start">
            {text.saveNote}
          </Button>
        </form>
      </section>
    </>
  );
}

/** Side panel for one lead. `onChange` runs after an edit, so the list can refresh. */
export default function LeadDrawer({ id, onClose, onChange }) {
  const dialogRef = useRef(null);
  const { lockScroll } = useMotion();
  const request = useRequest((signal) => fetchLead(id, signal), id);
  const [edited, setEdited] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    const unlock = lockScroll();
    return () => {
      unlock();
      dialog.close();
    };
  }, [lockScroll]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={text.details}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-xl overflow-y-auto bg-white text-ink backdrop:bg-ink-900/50"
      data-lenis-prevent
    >
      <div className="p-5 sm:p-7">
        <Loaded request={request}>
          {(loaded) => {
            const lead = edited ?? loaded;
            return (
              <>
                <h2 className="mb-4 pr-12 text-3xl">
                  {lead.firstName} {lead.lastName}
                </h2>
                <LeadDetails
                  lead={lead}
                  onChange={(changed) => {
                    setEdited(changed);
                    onChange();
                  }}
                />
              </>
            );
          }}
        </Loaded>
        <button
          type="button"
          aria-label={ADMIN.common.close}
          onClick={onClose}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-control hover:bg-ink/5"
        >
          <X aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
