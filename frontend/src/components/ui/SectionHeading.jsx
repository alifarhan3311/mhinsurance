import clsx from 'clsx';

export default function SectionHeading({ as: Tag = 'h2', eyebrow, title, intro, className }) {
  return (
    <div className={clsx('max-w-3xl', className)}>
      {eyebrow && <p className="mb-4 font-medium text-brand-600">{eyebrow}</p>}
      <Tag className="text-title">{title}</Tag>
      {intro && <p className="mt-5 max-w-[60ch] text-lead text-slate-600">{intro}</p>}
    </div>
  );
}
