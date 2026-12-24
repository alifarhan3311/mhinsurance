import ReactMarkdown from 'react-markdown';

const COMPONENTS = {
  // The page title is the only h1, so headings inside an article start at h2.
  h1: ({ children }) => <h2 className="mb-4 mt-12 text-3xl">{children}</h2>,
  h2: ({ children }) => <h2 className="mb-4 mt-12 text-3xl">{children}</h2>,
  h3: ({ children }) => <h3 className="mb-3 mt-8 text-2xl">{children}</h3>,
  p: ({ children }) => <p className="my-5">{children}</p>,
  ul: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6">{children}</ol>,
  a: ({ children, href }) => (
    <a href={href} className="text-brand-600 underline underline-offset-4 hover:text-ink">
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-brand pl-5">{children}</blockquote>
  ),
};

/** Renders article markdown. Raw HTML in the source is ignored. */
export default function Markdown({ children }) {
  return (
    <div className="max-w-[68ch] text-lg leading-relaxed">
      <ReactMarkdown components={COMPONENTS}>{children}</ReactMarkdown>
    </div>
  );
}
