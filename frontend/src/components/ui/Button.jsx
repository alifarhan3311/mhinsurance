import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-600',
  secondary: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream',
  inverse: 'bg-cream text-ink hover:bg-white',
  ghost: 'text-ink hover:bg-ink/5',
};

const SIZES = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-14 px-7 text-base',
};

/** Renders a router link with `to`, an anchor with `href`, and a button otherwise. */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', to, href, type = 'button', className, ...props },
  ref,
) {
  const classes = clsx(
    'inline-flex items-center justify-center gap-2 rounded-control font-medium',
    'transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (to) return <Link ref={ref} to={to} className={classes} {...props} />;
  if (href) return <a ref={ref} href={href} className={classes} {...props} />;
  return <button ref={ref} type={type} className={classes} {...props} />;
});

export default Button;
