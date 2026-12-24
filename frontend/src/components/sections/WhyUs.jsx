import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { Container, Photo, SectionHeading } from '../ui/index.js';

// Paper colour of each folder, and the text that goes on it.
const FOLDERS = [
  { paper: 'text-bone', text: 'text-ink', body: 'text-stone-600' },
  { paper: 'text-amber', text: 'text-ink', body: 'text-ink' },
  { paper: 'text-bone-300', text: 'text-ink', body: 'text-ink-500' },
  { paper: 'text-ink', text: 'text-white', body: 'text-white/85' },
];

/** Reasons as office folders. They stop one behind the other, so every tab stays in view. */
export default function WhyUs() {
  const { title, pillars } = HOME.why;
  return (
    <Container as="section" className="pb-section">
      <SectionHeading title={title} />
      <ul className="mt-12 [--tab:2.75rem] lg:mt-16 lg:[--tab:3.5rem]">
        {pillars.map((pillar, index) => {
          const { paper, text, body } = FOLDERS[index];
          return (
            <li
              key={pillar.title}
              className={clsx('sticky flex h-[calc(100svh-19rem)] max-h-[44rem] min-h-[27rem] flex-col', paper)}
              style={{
                top: `calc(5.75rem + ${index} * var(--tab))`,
                // Equal ends, so the folders leave the screen together.
                marginBottom: `calc(${pillars.length - 1 - index} * var(--tab))`,
              }}
            >
              <div
                className="relative h-[--tab] w-1/4 min-w-0"
                style={{ marginLeft: `${index * 25}%` }}
              >
                {/* The same curve as the logo tab, the other way up. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 256 70"
                  preserveAspectRatio="none"
                  className="absolute inset-0 size-full"
                >
                  <path
                    d="M0 70C16 70 23 63 30 50L47 18C54 5 62 0 76 0H180C194 0 202 5 209 18L226 50C233 63 240 70 256 70V71H0Z"
                    fill="currentColor"
                  />
                </svg>
                <span
                  aria-hidden="true"
                  className={clsx('relative grid h-full place-items-center text-xs font-medium sm:text-sm lg:text-lg', text)}
                >
                  {pillar.tab}
                </span>
              </div>
              <div
                className={clsx(
                  '-mt-px grid min-h-0 grow grid-rows-[auto_1fr] gap-6 rounded-panel bg-current p-5 pt-11 lg:grid-cols-[7fr_5fr] lg:grid-rows-1 lg:p-6 lg:pt-14',
                  index === 0 && 'rounded-tl-none',
                  index === pillars.length - 1 && 'rounded-tr-none',
                )}
              >
                <div className={clsx('flex flex-col lg:p-6 lg:pt-2', text)}>
                  <h3 className="max-w-[14ch] text-title lg:text-display">{pillar.title}</h3>
                  <p className={clsx('mt-4 max-w-[46ch] lg:mt-auto lg:pt-6 lg:text-lead', body)}>{pillar.body}</p>
                </div>
                <Photo
                  name={pillar.photo}
                  alt=""
                  sizes="(min-width: 1024px) 38vw, calc(100vw - 5rem)"
                  className="min-h-0 overflow-hidden rounded-card"
                />
              </div>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
