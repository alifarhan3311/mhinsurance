import { motion } from 'framer-motion';
import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { IN_VIEW, REVEAL } from '../animations/easing.js';
import { Container, SectionHeading } from '../ui/index.js';

// Each step is taller than the one before. On phones, each one reaches further out instead.
const STAIRS = [
  'ml-[24%] bg-bone lg:h-[52%]',
  'ml-[16%] bg-bone-300 lg:h-[68%]',
  'ml-[8%] bg-amber lg:h-[84%]',
  'ml-0 bg-ink text-white lg:h-full',
];

/** The four steps as a staircase that rises as it comes into view. */
export default function HowItWorks() {
  const { title, intro, steps } = HOME.how;
  const { reduced } = useMotion();
  return (
    <Container as="section" className="relative pb-section">
      <SectionHeading title={title} intro={intro} className="lg:absolute lg:max-w-[44%]" />
      <motion.ol
        initial={reduced ? false : 'hidden'}
        whileInView="shown"
        viewport={IN_VIEW}
        transition={{ staggerChildren: reduced ? 0 : 0.12 }}
        className="mt-12 grid gap-2 lg:mt-0 lg:h-[44rem] lg:grid-cols-4 lg:items-end"
      >
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            variants={{
              hidden: { clipPath: 'inset(100% 0% 0% 0% round 2rem)' },
              shown: { clipPath: 'inset(0% 0% 0% 0% round 2rem)', transition: { duration: 0.9, ease: REVEAL } },
            }}
            className={clsx('flex flex-col rounded-[2rem] p-6 lg:!ml-0 xl:p-8', STAIRS[index])}
          >
            <span aria-hidden="true" className="text-display font-medium tabular-nums">
              {index + 1}
            </span>
            <div className="mt-6 lg:mt-auto">
              <h3 className="text-heading">{step.title}</h3>
              <p className={clsx('mt-3', index === 3 ? 'text-white/85' : index === 0 ? 'text-stone-600' : 'text-ink')}>
                {step.body}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </Container>
  );
}
