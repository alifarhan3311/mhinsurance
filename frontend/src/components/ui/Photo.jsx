import clsx from 'clsx';
import { IMAGES } from '../../content/images.js';

/**
 * Responsive photo with a blurred preview.
 * `name` is a key in content/images.js. `sizes` tells the browser how wide it is shown.
 * Set `priority` on the main photo at the top of a page, and `alt=""` when it is decorative.
 */
export default function Photo({ name, alt, sizes = '100vw', priority = false, className }) {
  const image = IMAGES[name];
  const srcSet = (files) => `${files.sm} 640w, ${files.lg} ${image.width}w`;
  return (
    <picture className={clsx('block', className)}>
      <source type="image/avif" srcSet={srcSet(image.avif)} sizes={sizes} />
      <img
        src={image.webp.lg}
        srcSet={srcSet(image.webp)}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        loading={priority ? 'eager' : 'lazy'}
        {...(priority && { fetchpriority: 'high' })}
        className="size-full bg-cover bg-center object-cover"
        style={{ backgroundImage: `url(${image.blur})` }}
      />
    </picture>
  );
}
