import {
  Activity,
  BriefcaseBusiness,
  Car,
  Flower2,
  HeartPulse,
  House,
  Infinity as InfinityIcon,
  PawPrint,
  Shield,
  Stethoscope,
  Users,
} from 'lucide-react';

const ICONS = {
  'term-life-insurance': Shield,
  'universal-life-insurance': InfinityIcon,
  'health-insurance': Stethoscope,
  'critical-illness-insurance': HeartPulse,
  'disability-insurance': Activity,
  'funeral-insurance': Flower2,
  'group-benefits-insurance': Users,
  'business-insurance': BriefcaseBusiness,
  'pet-insurance': PawPrint,
  'home-insurance': House,
  'auto-insurance': Car,
};

export default function ServiceIcon({ slug, className = 'size-6' }) {
  const Icon = ICONS[slug];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={className} />;
}
