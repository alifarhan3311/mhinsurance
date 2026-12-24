import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { FormError, SubmitButton } from '../../components/forms/parts.jsx';
import { PhoneLinks } from '../../components/layout/ContactDetails.jsx';
import { Button, Container } from '../../components/ui/index.js';
import { CONSENT_TEXT } from '../../content/forms.js';
import { META } from '../../content/pages.js';
import { QUOTE, getDetailFields } from '../../content/quote.js';
import { getService } from '../../content/services.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { submitLead } from '../../lib/api.js';
import { Seo } from '../../lib/seo.jsx';
import { quoteSchemas } from '../../lib/validators.js';
import { useQuote } from '../../store/quote.js';
import { STEP_COMPONENTS } from './steps.jsx';

/** The details step is left out when none of the chosen services needs it. */
const getSteps = (services) =>
  getDetailFields(services).length
    ? ['services', 'about', 'details', 'contact']
    : ['services', 'about', 'contact'];

function toLead(answers) {
  const { services, smoker, consent, ...rest } = answers;
  const details = {};
  getDetailFields(services).forEach(({ name }) => {
    details[name] = answers[name];
  });
  const keep = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'ageBracket',
    'city',
    'province',
    'employmentStatus',
    'preferredContact',
    'preferredTime',
    'message',
    'website',
  ];
  return {
    type: 'quote',
    services,
    smoker: smoker === 'yes',
    details,
    consent: { given: consent, text: CONSENT_TEXT },
    ...Object.fromEntries(keep.map((name) => [name, rest[name]])),
  };
}

/** A link such as /quote?service=pet-insurance adds that service to the answers. */
function preselect(slug) {
  const { answers, save, goTo } = useQuote.getState();
  if (!getService(slug) || answers.services.includes(slug)) return;
  save({ services: [...answers.services, slug] });
  goTo('services');
}

function QuoteStep({ step, onNext, onBack, isLast, sending, error }) {
  const answers = useQuote((state) => state.answers);
  const schema =
    step === 'details' ? quoteSchemas.details(getDetailFields(answers.services)) : quoteSchemas[step];
  const form = useForm({
    // Consent is asked for again each time and is never filled in from saved answers.
    defaultValues: { ...answers, consent: false },
    resolver: zodResolver(schema.loose()),
  });
  const Fields = STEP_COMPONENTS[step];

  const goBack = () => {
    const { consent, ...values } = form.getValues();
    void consent;
    onBack(values);
  };

  return (
    <form noValidate onSubmit={form.handleSubmit(onNext)}>
      <Fields form={form} answers={answers} />
      <div className="mt-10 grid gap-4">
        <FormError>{error}</FormError>
        <div className="flex flex-row-reverse justify-end gap-3">
          <SubmitButton sending={sending}>{isLast ? QUOTE.submit : QUOTE.next}</SubmitButton>
          {step !== 'services' && (
            <Button variant="secondary" size="lg" onClick={goBack} disabled={sending}>
              {QUOTE.back}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

function QuoteSuccess() {
  const { title, body, urgent, home } = QUOTE.success;
  const { reduced } = useMotion();
  const headingRef = useRef(null);
  useEffect(() => headingRef.current.focus(), []);

  return (
    <Container className="pb-20 pt-36 lg:pb-32 lg:pt-44">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-20 text-ink">
        <motion.path
          d="M32 4a28 28 0 1 1 0 56a28 28 0 1 1 0-56M20 33l8.500 8.500L45 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </svg>
      <h1 ref={headingRef} tabIndex={-1} className="mt-8 text-display outline-none">
        {title}
      </h1>
      <p className="mt-6 max-w-[48ch] text-lead text-stone-600">{body}</p>
      <p className="mt-8 font-medium">{urgent}</p>
      <PhoneLinks className="mt-1 font-medium text-2xl" />
      <Button to={home.to} variant="secondary" size="lg" className="mt-10">
        {home.label}
      </Button>
    </Container>
  );
}

export default function QuotePage() {
  const [params] = useSearchParams();
  useState(() => preselect(params.get('service')));
  const { step: savedStep, answers, goTo, save, reset } = useQuote();
  const { reduced } = useMotion();
  const { status, error, submit } = useSubmit(async (lead) => {
    await submitLead(lead);
    reset();
  });
  const headingRef = useRef(null);
  const [moved, setMoved] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const steps = getSteps(answers.services);
  const step = steps.includes(savedStep) ? savedStep : 'about';
  const index = steps.indexOf(step);

  useEffect(() => {
    if (moved) headingRef.current?.focus();
  }, [step, moved]);

  if (status === 'sent') {
    return (
      <>
        <Seo {...META.quote} />
        <QuoteSuccess />
      </>
    );
  }

  const move = (values, target) => {
    setMoved(true);
    save(values);
    goTo(target);
  };
  const onNext = (values) => {
    const next = { ...answers, ...values };
    if (step === 'contact') {
      submit(toLead(next));
      return;
    }
    const nextSteps = getSteps(next.services);
    move(values, nextSteps[nextSteps.indexOf(step) + 1]);
  };

  const { title, intro } = QUOTE.steps[step];
  return (
    <Container className="grid gap-12 pb-section pt-32 lg:grid-cols-[4fr_7fr] lg:gap-24 lg:pt-40">
      <Seo {...META.quote} />
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p id="quote-progress" className="text-stone-600">
          {QUOTE.progress(index + 1, steps.length)}
        </p>
        <div
          role="progressbar"
          aria-labelledby="quote-progress"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={index + 1}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10"
        >
          <motion.div
            className="h-full origin-left bg-ink"
            initial={false}
            animate={{ scaleX: (index + 1) / steps.length }}
            transition={{ duration: reduced ? 0.01 : 0.4 }}
          />
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="mt-10 text-title outline-none">
          {title}
        </h1>
        <p className="mt-4 max-w-[40ch] text-lead text-stone-600">{intro}</p>
        {answers.firstName && (
          <p className="mt-6 text-sm text-stone-600">
            {!moved && <>{QUOTE.resumed} </>}
            <button
              type="button"
              className="font-medium text-ink underline underline-offset-4"
              onClick={() => {
                reset();
                setAttempt(attempt + 1);
              }}
            >
              {QUOTE.startOver}
            </button>
          </p>
        )}
      </div>
      <motion.div
        key={`${step}-${attempt}`}
        initial={reduced ? false : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
      >
        <QuoteStep
          step={step}
          isLast={step === 'contact'}
          onNext={onNext}
          onBack={(values) => move(values, steps[index - 1])}
          sending={status === 'sending'}
          error={error}
        />
      </motion.div>
    </Container>
  );
}
