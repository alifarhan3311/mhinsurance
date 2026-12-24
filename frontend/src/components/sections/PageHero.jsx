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
          'flex flex-col gap-10 pb-10 pt-32 lg:min-h-[36rem] lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-14',
          photo && 'xl:min-h-[42rem]',
        )}
      >
        <div>
          <SplitTextReveal as="h1" className="max-w-[11ch] text-hero">
            {withStop(title)}
          </SplitTextReveal>
          <FadeUp as="p" delay={0.1} className="mt-6 max-w-[46ch] text-lead text-stone-600">
            {intro}
          </FadeUp>
          {children}
        </div>
        {photo && (
          <FadeUp delay={0.15} className="w-56 shrink-0 sm:w-72 lg:w-[min(38%,29rem)]">
            <Photo name={photo} alt="" priority sizes="60vw" className="shield-mask" />
          </FadeUp>
        )}
      </Container>
    </Panel>
  );
}
