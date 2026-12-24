import FinalCta from '../components/sections/FinalCta.jsx';
import HowItWorks from '../components/sections/HowItWorks.jsx';
import LifeStageSelector from '../components/sections/LifeStageSelector.jsx';
import ResourcesTeaser from '../components/sections/ResourcesTeaser.jsx';
import ServiceDeck from '../components/sections/ServiceDeck.jsx';
import ShieldStory from '../components/sections/ShieldStory.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import TrustStrip from '../components/sections/TrustStrip.jsx';
import WhyUs from '../components/sections/WhyUs.jsx';
import { META } from '../content/pages.js';
import { agencyJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';

export default function HomePage() {
  return (
    <>
      <Seo {...META.home} jsonLd={[agencyJsonLd()]} />
      <ShieldStory />
      <ServiceDeck />
      <TrustStrip />
      <WhyUs />
      <HowItWorks />
      <LifeStageSelector />
      <Testimonials />
      <ResourcesTeaser />
      <FinalCta />
    </>
  );
}
