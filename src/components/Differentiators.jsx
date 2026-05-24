import { differentiators } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

export default function Differentiators() {
  return (
    <section className="section-pad">
      <div className="page-shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <SectionReveal className="lg:sticky lg:top-32">
          <SectionHeading eyebrow="What makes us different" title="Thoughtful support that feels organised from the first conversation.">
            Premium care is not about complicated systems. It is about people, timing, communication,
            and a support plan that makes everyday life feel calmer.
          </SectionHeading>
          <div className="mt-8 rounded-[2rem] bg-navy p-6 text-white shadow-soft">
            <p className="text-lg font-black">Clear, warm, and practical.</p>
            <p className="mt-3 leading-7 text-white/[0.72]">
              Every enquiry is treated as a real-life situation, not a generic service request.
            </p>
          </div>
        </SectionReveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <SectionReveal key={item.title} delay={index * 65}>
                <article className="glass-card group min-h-[190px] rounded-[2rem] p-6 transition hover:-translate-y-1 hover:bg-white/[0.78] hover:shadow-soft">
                  <span className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-2xl bg-orange/[0.12] text-orange transition group-hover:bg-navy group-hover:text-orange-light">
                    <Icon className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-7 text-xl font-black leading-tight text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-navy-soft">
                    Support settings are reviewed with care so the participant, family, and care team
                    can stay aligned.
                  </p>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
