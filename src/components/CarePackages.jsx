import { Check, ShieldQuestion } from 'lucide-react';
import { packages } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { ButtonLink, SectionHeading } from './ui.jsx';

export default function CarePackages() {
  return (
    <section className="section-pad bg-linen/75">
      <div className="page-shell">
        <SectionReveal>
          <SectionHeading
            eyebrow="Care packages"
            title="Flexible support options without fixed pricing claims."
            align="center"
          >
            These frontend-only package cards are written as enquiry pathways. Final support depends
            on your NDIS plan and individual needs.
          </SectionHeading>
        </SectionReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pack, index) => (
            <SectionReveal key={pack.title} delay={index * 90}>
              <article
                className={`relative flex h-full flex-col rounded-[2.2rem] p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft ${
                  pack.featured
                    ? 'bg-navy text-white ring-4 ring-orange/20'
                    : 'border border-white/75 bg-white/[0.66] text-navy backdrop-blur-xl'
                }`}
              >
                {pack.featured ? (
                  <div className="absolute right-6 top-6 rounded-full bg-orange px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white">
                    Popular
                  </div>
                ) : null}

                <ShieldQuestion className={`h-9 w-9 ${pack.featured ? 'text-orange-light' : 'text-orange'}`} />
                <h3 className="mt-7 max-w-[16rem] text-2xl font-black leading-tight">{pack.title}</h3>
                <p className={`mt-5 text-sm font-black uppercase tracking-[0.18em] ${pack.featured ? 'text-orange-light' : 'text-sage-dark'}`}>
                  Best for
                </p>
                <p className={`mt-3 leading-7 ${pack.featured ? 'text-white/[0.72]' : 'text-navy-soft'}`}>{pack.bestFor}</p>

                <div className="mt-7 grid gap-3">
                  {pack.included.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${pack.featured ? 'bg-white/[0.12] text-orange-light' : 'bg-sage/[0.18] text-sage-dark'}`}>
                        <Check className="h-4 w-4" />
                      </span>
                      <span className={pack.featured ? 'text-white/[0.78]' : 'text-navy-soft'}>{item}</span>
                    </div>
                  ))}
                </div>

                <ButtonLink
                  href="#contact"
                  variant={pack.featured ? 'primary' : 'secondary'}
                  className="mt-8"
                >
                  Request Package Info
                </ButtonLink>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={160}>
          <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-[1.5rem] border border-orange/20 bg-orange/10 p-5 text-sm font-bold leading-6 text-navy-soft">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
            <span>Final support depends on your NDIS plan and individual needs.</span>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
