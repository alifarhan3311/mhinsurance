import { lazy } from 'react';
import FinalCta from '../components/sections/FinalCta.jsx';
import Hero from '../components/sections/Hero.jsx';
import HowItWorks from '../components/sections/HowItWorks.jsx';
import LifeStageSelector from '../components/sections/LifeStageSelector.jsx';
import ResourcesTeaser from '../components/sections/ResourcesTeaser.jsx';
import ServicesTabs from '../components/sections/ServicesTabs.jsx';
import StatsBand from '../components/sections/StatsBand.jsx';
import TrustStrip from '../components/sections/TrustStrip.jsx';
import WhyUs from '../components/sections/WhyUs.jsx';
import { LoadWhenNear } from '../components/ui/index.js';
import { META } from '../content/pages.js';
import { agencyJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';

// Loaded separately because it brings in Swiper.
const Testimonials = lazy(() => import('../components/sections/Testimonials.jsx'));

export default function HomePage() {
  return (
    <>
      <Seo {...META.home} jsonLd={[agencyJsonLd()]} />
      <Hero />
      <TrustStrip />
      <ServicesTabs />
      <WhyUs />
      <HowItWorks />
      <LifeStageSelector />
      <StatsBand />
      <LoadWhenNear fallback={<div className="min-h-[40rem]" />}>
        <Testimonials />
      </LoadWhenNear>
      <ResourcesTeaser />
      <FinalCta />
    </>
  );
}
