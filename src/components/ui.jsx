import { ArrowRight } from 'lucide-react';

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon: Icon = ArrowRight,
  className = '',
}) {
  const variants = {
    primary:
      'bg-orange text-white shadow-glow hover:-translate-y-0.5 hover:bg-clay focus-visible:outline-orange',
    secondary:
      'border border-navy/[0.15] bg-white/70 text-navy shadow-card hover:-translate-y-0.5 hover:border-orange/40 hover:bg-white focus-visible:outline-orange',
    dark:
      'bg-navy text-white shadow-card hover:-translate-y-0.5 hover:bg-navy-soft focus-visible:outline-orange',
  };

  return (
    <a
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition ${variants[variant]} ${className}`}
    >
      {children}
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} /> : null}
    </a>
  );
}

export function SectionHeading({ eyebrow, title, children, align = 'left', className = '' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-orange">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold leading-tight text-navy sm:text-5xl">
        {title}
      </h2>
      {children ? <p className="mt-5 text-lg leading-8 text-navy-soft">{children}</p> : null}
    </div>
  );
}
