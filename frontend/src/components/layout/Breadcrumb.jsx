import { Link } from 'react-router-dom';
import { SERVICE_PAGE } from '../../content/serviceDetails.js';

/** `trail` is a list of `[name, path]`. The last entry is the current page. */
export default function Breadcrumb({ trail }) {
  return (
    <nav aria-label={SERVICE_PAGE.breadcrumbLabel} className="text-sm text-slate-600">
      <ol className="flex flex-wrap gap-x-2">
        {trail.map(([name, path], index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={path} className="flex gap-x-2">
              {isLast ? (
                <span aria-current="page" className="text-ink">
                  {name}
                </span>
              ) : (
                <>
                  <Link to={path} className="underline underline-offset-4 hover:text-ink">
                    {name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
