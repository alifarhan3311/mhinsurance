import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { FormError } from '../../components/forms/parts.jsx';
import Wordmark from '../../components/layout/Wordmark.jsx';
import { Button, Input } from '../../components/ui/index.js';
import { ADMIN } from '../../content/admin.js';
import { Seo } from '../../lib/seo.jsx';
import { useAuth } from '../../store/auth.js';

const { login, pages, common } = ADMIN;

function errorText(error) {
  const status = error.response?.status;
  if (status === 401 || status === 400) return login.wrong;
  if (status === 429) return login.tooMany;
  return login.failed;
}

export default function LoginPage() {
  const { status, logIn } = useAuth();
  const { state } = useLocation();
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  if (status === 'in') return <Navigate to={state?.from ?? '/admin'} replace />;

  const onSubmit = async (event) => {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));
    if (!email || !password) {
      setError(login.required);
      return;
    }
    setError('');
    setSending(true);
    try {
      await logIn({ email: email.trim(), password });
    } catch (failure) {
      setError(errorText(failure));
      setSending(false);
    }
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-cream-100 p-5">
      <Seo title={pages.login} noindex />
      <div className="w-full max-w-sm">
        <Wordmark />
        <h1 className="mt-8 text-3xl">{pages.login}</h1>
        <p className="mt-1 text-slate-600">{login.intro}</p>
        <form noValidate onSubmit={onSubmit} className="mt-6 grid gap-5">
          <Input label={login.email} name="email" type="email" autoComplete="username" />
          <Input
            label={login.password}
            name="password"
            type="password"
            autoComplete="current-password"
          />
          <FormError>{error}</FormError>
          <Button type="submit" size="lg" disabled={sending}>
            {sending ? common.loading : login.submit}
          </Button>
        </form>
      </div>
    </main>
  );
}
