import { useRef } from 'react';
import { useHeaderOverPhoto } from '../../store/header.js';
import { FadeUp, SplitTextReveal } from '../animations/index.js';
import { Container, Panel, Photo } from '../ui/index.js';

/** Page opening with the title over a photo. `above` sits over the title, `children` below. */
export default function PhotoHero({ photo, title, intro, above, children }) {
  const ref = useRef(null);
  useHeaderOverPhoto(ref);
  return (
    <Panel ref={ref} as="div" tone="photo" className="mb-14 mt-frame lg:mb-24">
      <Photo name={photo} alt="" priority className="absolute inset-0 -z-20" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(8,29,51,0.6),rgba(8,29,51,0.15)_40%,rgba(8,29,51,0.82))]"
      />
      <Container className="flex min-h-[28rem] flex-col items-start justify-end pb-10 pt-32 lg:min-h-[66svh] lg:pb-14">
        {above}
        <SplitTextReveal as="h1" className="mt-5 max-w-[14ch] text-display">
          {title}
        </SplitTextReveal>
        <FadeUp as="p" delay={0.2} className="mt-6 max-w-[40ch] text-lead">
          {intro}
        </FadeUp>
        {children}
      </Container>
    </Panel>
  );
}
