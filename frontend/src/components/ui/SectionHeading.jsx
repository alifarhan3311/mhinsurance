import clsx from 'clsx';
import FadeUp from '../animations/FadeUp.jsx';
import SplitTextReveal from '../animations/SplitTextReveal.jsx';

export default function SectionHeading({
  as = 'h2',
  size = 'title',
  eyebrow,
  title,
  intro,
  className,
}) {
  return (
    <div className={clsx('max-w-3xl', className)}>
      {eyebrow && <p className="mb-4 font-medium text-brand-600">{eyebrow}</p>}
      <SplitTextReveal as={as} className={size === 'display' ? 'text-display' : 'text-title'}>
        {title}
      </SplitTextReveal>
      {intro && (
        <FadeUp as="p" delay={0.1} className="mt-5 max-w-[60ch] text-lead text-slate-600">
          {intro}
        </FadeUp>
      )}
    </div>
  );
}
