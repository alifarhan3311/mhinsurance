import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { COMPANY } from '../../config/company.js';

// Text wordmark until a logo file is supplied.
export default function Wordmark({ className }) {
  return (
    <Link to="/" className={clsx('font-display text-2xl font-semibold tracking-tight', className)}>
      {COMPANY.name}
    </Link>
  );
}
