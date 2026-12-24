import clsx from 'clsx';
import { IMAGES } from '../../content/images.js';
import Photo from './Photo.jsx';

const LIBRARY = 'photo:';

/** `coverImage` is an uploaded image URL, or "photo:name" for one from content/images.js. */
export default function ArticleCover({ article, className, sizes, priority = false }) {
  const cover = article.coverImage ?? '';
  const name = cover.startsWith(LIBRARY) ? cover.slice(LIBRARY.length) : null;

  if (IMAGES[name]) {
    return <Photo name={name} alt="" sizes={sizes} priority={priority} className={className} />;
  }
  return (
    <div className={clsx('bg-brand-50', className)}>
      {!name && cover && (
        <img
          src={cover}
          alt=""
          width="1200"
          height="800"
          loading={priority ? 'eager' : 'lazy'}
          className="size-full object-cover"
        />
      )}
    </div>
  );
}
