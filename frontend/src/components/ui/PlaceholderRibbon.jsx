import { PLACEHOLDER_NOTICE, TODO_REPLACE } from '../../content/_placeholders.js';

/** Marks sample content while developing. Never shown in production builds. */
export default function PlaceholderRibbon() {
  if (!import.meta.env.DEV || !TODO_REPLACE) return null;
  return (
    <p className="mb-4 w-fit rounded-full bg-amber px-3 py-1 text-sm font-medium text-ink">
      {PLACEHOLDER_NOTICE}
    </p>
  );
}
