import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import clsx from 'clsx';
import { COMPANY } from '../../config/company.js';

// Text wordmark until a logo file is supplied.
export default function Wordmark({ className }) {
  return (
    <Link
      to="/"
      className={clsx('inline-flex flex-col items-center gap-0.5 font-semibold leading-none tracking-tight', className)}
    >
      <ShieldCheck aria-hidden="true" className="size-5" strokeWidth={1.75} />
      {COMPANY.name}
    </Link>
  );
}
