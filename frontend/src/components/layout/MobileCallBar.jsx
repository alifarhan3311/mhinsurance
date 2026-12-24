import { Mail, Phone } from 'lucide-react';
import { COMPANY } from '../../config/company.js';
import { QUOTE_LINK } from '../../config/nav.js';
import { UI } from '../../content/ui.js';
import { useSite } from '../../store/site.js';
import { Button } from '../ui/index.js';

export default function MobileCallBar() {
  const [weekdays] = useSite((state) => state.hours);
  return (
    <aside
      aria-label={UI.contact}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
    >
      <p className="mb-1.5 text-center text-xs text-slate-600">
        {weekdays.days}, {weekdays.time}
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Button href={`tel:${COMPANY.phones[0].tel}`} variant="secondary" className="gap-1.5 whitespace-nowrap !px-1">
          <Phone aria-hidden="true" className="size-4 shrink-0" />
          {UI.callNow}
        </Button>
        <Button href={`mailto:${COMPANY.email}`} variant="secondary" className="gap-1.5 whitespace-nowrap !px-1">
          <Mail aria-hidden="true" className="size-4 shrink-0" />
          {UI.email}
        </Button>
        <Button to={QUOTE_LINK.to} variant="accent" className="gap-1.5 whitespace-nowrap !px-1">
          {UI.getQuote}
        </Button>
      </div>
    </aside>
  );
}
