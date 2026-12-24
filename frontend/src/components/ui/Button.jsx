import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

const VARIANTS = {
  primary: 'bg-ink text-white hover:bg-ink-500',
  accent: 'bg-amber text-ink hover:bg-amber-600',
  secondary: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white',
  inverse: 'bg-white text-ink hover:bg-bone',
  outline: 'border border-white/50 text-white hover:border-white hover:bg-white hover:text-ink',
  ghost: 'text-ink hover:bg-ink/5',
};

const ARROW = {
  primary: 'bg-white text-ink',
  accent: 'bg-ink text-white',
  secondary: 'bg-ink text-white group-hover:bg-white group-hover:text-ink',
  inverse: 'bg-ink text-white',
  outline: 'bg-white text-ink group-hover:bg-ink group-hover:text-white',
};

const SIZES = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-14 px-7 text-base',
};

// With an arrow, the right side is tight so the circle follows the button's curve.
const ARROW_SIZES = {
  md: ['min-h-11 pl-5 pr-1.5 text-sm', 'size-8'],
  lg: ['min-h-14 pl-7 pr-2 text-base', 'size-10'],
};

/**
 * Renders a router link with `to`, an anchor with `href`, and a button otherwise.
 * `arrow` adds a round arrow at the end, for links that lead to another page.
 */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', arrow = false, to, href, type = 'button', className, children, ...props },
  ref,
) {
  const [arrowPadding, arrowSize] = ARROW_SIZES[size];
  const classes = clsx(
    'group inline-flex items-center justify-center rounded-full font-medium',
    'transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    arrow ? ['gap-3', arrowPadding] : ['gap-2', SIZES[size]],
    className,
  );
  const content = arrow ? (
    <>
      {children}
      <span
        aria-hidden="true"
        className={clsx('grid shrink-0 place-items-center rounded-full transition-colors', ARROW[variant], arrowSize)}
      >
        <ArrowUpRight className="size-4 transition-transform duration-300 ease-reveal group-hover:rotate-45" />
      </span>
    </>
  ) : (
    children
  );

  if (to) return <Link ref={ref} to={to} className={classes} {...props}>{content}</Link>;
  if (href) return <a ref={ref} href={href} className={classes} {...props}>{content}</a>;
  return <button ref={ref} type={type} className={classes} {...props}>{content}</button>;
});

export default Button;
