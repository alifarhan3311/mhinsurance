import clsx from 'clsx';
import { COMPANY, MAPS_URL } from '../../config/company.js';
import { UI } from '../../content/ui.js';
import { useSite } from '../../store/site.js';

const link = 'underline-offset-4 hover:underline';

export function PhoneLinks({ className }) {
  return (
    <ul className={className}>
      {COMPANY.phones.map((phone) => (
        <li key={phone.tel}>
          <a href={`tel:${phone.tel}`} className={clsx(link, 'inline-block py-1 tabular-nums')}>
            {phone.display}
          </a>{' '}
          <span className="text-sm opacity-75">{phone.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function EmailLink({ className }) {
  return (
    <a href={`mailto:${COMPANY.email}`} className={clsx(link, className)}>
      {COMPANY.email}
    </a>
  );
}

export function AddressLink({ className }) {
  const { street, city, province, country } = COMPANY.address;
  return (
    <address className={clsx('not-italic', className)}>
      <a href={MAPS_URL} target="_blank" rel="noreferrer" className={link}>
        {street}
        <br />
        {city}, {province}, {country}
        <span className="sr-only"> {UI.opensInNewTab}</span>
      </a>
    </address>
  );
}

export function OfficeHours({ className }) {
  const hours = useSite((state) => state.hours);
  return (
    <dl className={clsx('grid gap-1', className)}>
      {hours.map(({ days, time }) => (
        <div key={days} className="flex flex-wrap justify-between gap-x-6">
          <dt>{days}</dt>
          <dd className="tabular-nums">{time}</dd>
        </div>
      ))}
    </dl>
  );
}

export function InstagramLink({ className }) {
  return (
    <a
      href={COMPANY.social.instagram}
      target="_blank"
      rel="noreferrer"
      className={clsx(link, className)}
    >
      {UI.instagram}
      <span className="sr-only"> {UI.opensInNewTab}</span>
    </a>
  );
}
