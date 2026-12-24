import { MAPS_URL, MAP_EMBED_URL } from '../../config/company.js';
import { ABOUT } from '../../content/about.js';
import { Button } from '../ui/index.js';

export default function OfficeMap({ className }) {
  return (
    <div className={className}>
      <iframe
        title={ABOUT.mapTitle}
        src={MAP_EMBED_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-96 w-full rounded-panel border border-ink/10 bg-cream-100 lg:h-[28rem]"
      />
      <Button href={MAPS_URL} target="_blank" rel="noreferrer" variant="secondary" className="mt-4">
        {ABOUT.directions}
      </Button>
    </div>
  );
}
