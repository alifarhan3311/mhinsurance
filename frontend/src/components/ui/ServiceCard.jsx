import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import ServiceIcon from './ServiceIcon.jsx';

/** Links to a service page. `body` replaces the one-line description. */
export default function ServiceCard({ service, body, linkLabel, headingLevel: Heading = 'h3', className }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className={clsx(
        'group flex h-full flex-col rounded-card border border-ink/10 bg-white p-6 sm:p-7',
        'transition duration-300 ease-reveal hover:-translate-y-1 hover:border-ink/40',
        className,
      )}
    >
      <span className="flex items-start justify-between text-brand">
        <ServiceIcon slug={service.slug} className="size-7" />
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 text-ink transition duration-300 lg:-translate-x-2 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100"
        />
      </span>
      <Heading className="mt-8 text-heading">{service.name}</Heading>
      <p className="mt-2 text-slate-600">{body ?? service.oneLiner}</p>
      {linkLabel && (
        <span className="mt-auto pt-6 font-medium text-brand-600 underline-offset-4 group-hover:underline">
          {linkLabel}
        </span>
      )}
    </Link>
  );
}
