import Link from 'next/link';

const baseClasses =
  'btn-accent inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold [font-family:var(--font-display)]';

export default function Button({ href, children, className = '', ...props }) {
  const classes = `${baseClasses} ${className}`.trim();

  if (!href) {
    return (
      <button type="button" {...props} className={classes}>
        {children}
      </button>
    );
  }

  // Next.js Link for internal routes; plain anchor for hashes, mailto and external links.
  const Tag = href.startsWith('/') ? Link : 'a';

  return (
    <Tag href={href} {...props} className={classes}>
      {children}
    </Tag>
  );
}
