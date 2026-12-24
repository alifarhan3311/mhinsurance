import clsx from 'clsx';
import FadeUp from '../animations/FadeUp.jsx';
import SplitTextReveal from '../animations/SplitTextReveal.jsx';

export default function SectionHeading({
  as = 'h2',
  size = 'title',
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
}) {
  return (
    <div className={clsx(align === 'center' ? 'mx-auto max-w-5xl text-center' : 'max-w-3xl', className)}>
      {eyebrow && <p className="mb-4 font-medium text-ink">{eyebrow}</p>}
      <SplitTextReveal as={as} className={size === 'display' ? 'text-display' : 'text-title'}>
        {title}
      </SplitTextReveal>
      {intro && (
        <FadeUp as="p" delay={0.1} className={clsx('mt-6 max-w-[56ch] text-lead text-stone-600', align === 'center' && 'mx-auto')}>
          {intro}
        </FadeUp>
      )}
    </div>
  );
}
