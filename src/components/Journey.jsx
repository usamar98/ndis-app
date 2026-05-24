import { journeySteps } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { ButtonLink, SectionHeading } from './ui.jsx';

export default function Journey() {
  return (
    <section id="ndis-support" className="section-pad bg-navy text-white">
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <SectionReveal>
            <SectionHeading
              eyebrow="NDIS support journey"
              title="A calm pathway from first enquiry to ongoing care."
              className="text-white"
            >
              <span className="text-white/[0.72]">
                Know what happens next. We keep the process clear, flexible, and participant-led.
              </span>
            </SectionHeading>
          </SectionReveal>
          <SectionReveal delay={100} className="lg:justify-self-end">
            <ButtonLink href="#contact" variant="primary">
              Start with a free consultation
            </ButtonLink>
          </SectionReveal>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-7 top-0 hidden h-full w-px bg-white/[0.18] md:block" />
          <div className="grid gap-5">
            {journeySteps.map((step, index) => (
              <SectionReveal key={step} delay={index * 80}>
                <article className="group grid gap-5 rounded-[2rem] border border-white/[0.12] bg-white/[0.07] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.1] md:grid-cols-[4.5rem_1fr_auto] md:items-center">
                  <div className="relative grid h-14 w-14 place-items-center rounded-full bg-orange text-xl font-black text-white shadow-glow">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">{step}</h3>
                    <p className="mt-2 max-w-2xl leading-7 text-white/[0.68]">
                      A clear step designed to help support feel practical, personal, and easy to
                      adjust as needs change.
                    </p>
                  </div>
                  <span className="hidden rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-orange-light md:inline-flex">
                    Step {String(index + 1).padStart(2, '0')}
                  </span>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
