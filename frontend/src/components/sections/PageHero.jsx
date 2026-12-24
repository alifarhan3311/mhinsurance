import clsx from 'clsx';
import { FadeUp, SplitTextReveal } from '../animations/index.js';
import { Container, Panel, Photo } from '../ui/index.js';

const withStop = (text) => (/[.?!]$/.test(text) ? text : `${text}.`);

/** Opening for inner pages. `photo` is a key in content/images.js, shown inside the shield. */
export default function PageHero({ title, intro, photo, children }) {
  return (
    <Panel as="div" className="mb-14 mt-frame lg:mb-24">
      <Container
        className={clsx(
          'flex flex-col pb-10 pt-28 sm:flex-row sm:items-end sm:justify-between sm:gap-10 lg:gap-16 lg:pb-12',
          !photo && 'lg:pt-40',
        )}
      >
        <div>
          <SplitTextReveal as="h1" className="max-w-[16ch] text-display">
            {withStop(title)}
          </SplitTextReveal>
          <FadeUp as="p" delay={0.1} className="mt-5 max-w-[46ch] text-lead text-slate-600">
            {intro}
          </FadeUp>
          {children}
        </div>
        {photo && (
          <FadeUp delay={0.15} className="hidden w-56 shrink-0 sm:block lg:w-72">
            <Photo name={photo} alt="" priority sizes="60vw" className="shield-mask" />
          </FadeUp>
        )}
      </Container>
    </Panel>
  );
}
