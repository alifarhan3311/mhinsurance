import clsx from 'clsx';

const TONES = {
  neutral: 'bg-ink/5 text-ink',
  brand: 'bg-brand-50 text-brand-600',
  gold: 'bg-gold/20 text-ink',
};

export default function Badge({ tone = 'neutral', className, ...props }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}
