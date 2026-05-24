import { ArrowIcon, services } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="page-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Practical support for daily comfort, community connection, and independence."
          >
            Choose a single service or build a flexible mix around your NDIS plan, routines, goals,
            and the people who support you.
          </SectionHeading>
          <a
            href="#contact"
            className="focus-ring inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-black text-white shadow-card transition hover:-translate-y-0.5 hover:bg-navy-soft"
          >
            Ask about availability
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <SectionReveal key={service.title} delay={index * 45}>
                <article className="glass-card group h-full rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.76] hover:shadow-soft">
                  <div className="flex items-start justify-between gap-5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sage/[0.18] text-sage-dark transition group-hover:bg-orange group-hover:text-white">
                      <Icon className="h-7 w-7" strokeWidth={2.1} />
                    </span>
                    <span className="rounded-full bg-white/[0.65] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-orange shadow-sm">
                      NDIS
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-black tracking-tight text-navy">{service.title}</h3>
                  <p className="mt-4 text-base leading-7 text-navy-soft">{service.description}</p>
                  <a
                    href="#contact"
                    className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full text-sm font-black text-orange transition group-hover:gap-3"
                  >
                    View details
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
