import { useState } from 'react';
import { AdminHeading, Loaded, panel } from '../../components/admin/parts.jsx';
import { FormError } from '../../components/forms/parts.jsx';
import { Button, Input, Textarea } from '../../components/ui/index.js';
import { ADMIN } from '../../content/admin.js';
import { useRequest } from '../../hooks/useRequest.js';
import { fetchSettings, saveSettings } from '../../lib/adminApi.js';
import { Seo } from '../../lib/seo.jsx';
import { useAuth } from '../../store/auth.js';
import { useSite } from '../../store/site.js';

const text = ADMIN.settings;
const { common } = ADMIN;

function SettingsForm({ settings }) {
  const isAdmin = useAuth((state) => state.user.role === 'admin');
  const [banner, setBanner] = useState(settings.banner);
  const [hours, setHours] = useState(settings.hours);
  const [recipients, setRecipients] = useState(settings.notificationRecipients.join('\n'));
  const [state, setState] = useState({ busy: false, saved: false, error: '' });

  const setRow = (index, changes) =>
    setHours(hours.map((row, position) => (position === index ? { ...row, ...changes } : row)));

  const save = async (event) => {
    event.preventDefault();
    setState({ busy: true, saved: false, error: '' });
    try {
      await saveSettings({
        banner,
        hours: hours.filter(({ days, time }) => days.trim() && time.trim()),
        notificationRecipients: recipients
          .split(/[\n,]/)
          .map((address) => address.trim())
          .filter(Boolean),
      });
      setState({ busy: false, saved: true, error: '' });
      useSite.getState().load();
    } catch (error) {
      const invalid = error.response?.status === 400;
      setState({
        busy: false,
        saved: false,
        error: invalid ? text.recipientsInvalid : common.saveFailed,
      });
    }
  };

  return (
    <form noValidate onSubmit={save} className="max-w-2xl">
      {!isAdmin && <p className="mb-5 rounded-control bg-gold/20 px-4 py-3">{text.adminOnly}</p>}
      <fieldset disabled={!isAdmin} className="grid gap-6">
        <Textarea
          label={text.banner}
          hint={text.bannerHint}
          rows={2}
          maxLength={300}
          value={banner}
          onChange={(event) => setBanner(event.target.value)}
        />
        <fieldset className={`${panel} p-5`}>
          <legend className="px-1 font-medium">{text.hours}</legend>
          <p className="mb-4 text-sm text-slate-600">{text.hoursHint}</p>
          {hours.map((row, index) => (
            <div key={index} className="mb-3 grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <Input
                label={text.days}
                value={row.days}
                onChange={(event) => setRow(index, { days: event.target.value })}
              />
              <Input
                label={text.time}
                value={row.time}
                onChange={(event) => setRow(index, { time: event.target.value })}
              />
              <Button
                variant="secondary"
                onClick={() => setHours(hours.filter((_, position) => position !== index))}
              >
                {text.removeRow}
              </Button>
            </div>
          ))}
          <Button
            variant="secondary"
            disabled={hours.length >= 7}
            onClick={() => setHours([...hours, { days: '', time: '' }])}
          >
            {text.addRow}
          </Button>
        </fieldset>
        <Textarea
          label={text.recipients}
          hint={text.recipientsHint}
          rows={3}
          value={recipients}
          onChange={(event) => setRecipients(event.target.value)}
        />
        <div className="flex items-center gap-4">
          <Button type="submit" disabled={state.busy}>
            {state.busy ? common.saving : common.save}
          </Button>
          <p role="status" className="text-brand-600">
            {state.saved && common.saved}
          </p>
        </div>
        <FormError>{state.error}</FormError>
      </fieldset>
    </form>
  );
}

export default function SettingsPage() {
  const request = useRequest(fetchSettings, 'settings');
  return (
    <>
      <Seo title={ADMIN.pages.settings} noindex />
      <AdminHeading title={ADMIN.pages.settings} />
      <Loaded request={request}>{(settings) => <SettingsForm settings={settings} />}</Loaded>
    </>
  );
}
