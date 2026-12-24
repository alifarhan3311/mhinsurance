import clsx from 'clsx';

const TONES = {
  neutral: 'bg-ink/5 text-ink',
  brand: 'bg-bone text-ink',
  gold: 'bg-amber/20 text-ink',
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
