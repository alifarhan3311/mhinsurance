import clsx from 'clsx';

const TONES = {
  white: 'border-ink/10 bg-white',
  cream: 'border-ink/10 bg-cream-100',
  brand: 'border-brand/20 bg-brand-50',
  ink: 'on-ink border-ink bg-ink text-cream',
};

export default function Card({ as: Tag = 'div', tone = 'white', className, ...props }) {
  return (
    <Tag className={clsx('rounded-card border p-6 sm:p-8', TONES[tone], className)} {...props} />
  );
}
