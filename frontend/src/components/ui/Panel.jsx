import { forwardRef } from 'react';
import clsx from 'clsx';

const TONES = {
  bone: 'bg-bone',
  ink: 'on-ink bg-ink text-white',
  photo: 'on-ink bg-ink text-white',
};

/** A large rounded surface set just inside the edges of the window. */
const Panel = forwardRef(function Panel(
  { as: Tag = 'section', tone = 'bone', className, ...props },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={clsx('relative isolate mx-frame overflow-clip rounded-panel', TONES[tone], className)}
      {...props}
    />
  );
});

export default Panel;
