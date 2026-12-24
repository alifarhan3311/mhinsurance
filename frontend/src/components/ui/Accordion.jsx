import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

function AccordionItem({ title, children, headingLevel: Heading }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-ink/15">
      <Heading className="font-sans">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium"
        >
          {title}
          <Plus
            aria-hidden="true"
            className={clsx('size-5 shrink-0 transition-transform duration-300', open && 'rotate-45')}
          />
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={clsx(
          'grid transition-all duration-300 ease-reveal',
          // `invisible` also takes closed answers out of the tab order.
          open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="max-w-[65ch] pb-6 text-stone-600">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** `items` is a list of `{ id, title, content }`. */
export default function Accordion({ items, headingLevel = 'h3', className }) {
  return (
    <div className={clsx('border-t border-ink/15', className)}>
      {items.map((item) => (
        <AccordionItem key={item.id} title={item.title} headingLevel={headingLevel}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
