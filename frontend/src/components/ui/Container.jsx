import clsx from 'clsx';

export default function Container({ as: Tag = 'div', className, ...props }) {
  return <Tag className={clsx('mx-auto w-full max-w-container px-gutter', className)} {...props} />;
}
