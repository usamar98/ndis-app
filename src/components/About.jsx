import { CheckCircle2, MessageSquareText, Shield, UserRoundCheck } from 'lucide-react';
import SectionReveal from './SectionReveal.jsx';
import { ButtonLink, SectionHeading } from './ui.jsx';

const points = [
  'Support with dignity, respect, and consistency',
  'Care shaped around goals, routines, and family needs',
  'Clear communication with participants, families, and coordinators',
];

export default function About() {
  return (
    <section id="about" className="section-pad bg-linen/[0.72]">
      <div className="page-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionReveal>
          <div className="relative">
            <div className="rounded-[2.5rem] bg-navy p-5 shadow-soft">
              <div className="rounded-[2rem] border border-white/[0.12] bg-navy-glow p-7 text-white sm:p-9">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.6rem] bg-white/[0.09] p-5 backdrop-blur">
                    <Shield className="h-8 w-8 text-orange-light" />
                    <p className="mt-8 text-4xl font-black">Trust</p>
                    <p className="mt-2 text-sm leading-6 text-white/[0.68]">Care relationships built with calm consistency.</p>
                  </div>
                  <div className="rounded-[1.6rem] bg-white/[0.09] p-5 backdrop-blur sm:mt-10">
                    <MessageSquareText className="h-8 w-8 text-sage" />
                    <p className="mt-8 text-4xl font-black">Clarity</p>
                    <p className="mt-2 text-sm leading-6 text-white/[0.68]">Updates that keep circles of support aligned.</p>
                  </div>
                </div>
                <div className="mt-4 rounded-[1.6rem] bg-cream p-5 text-navy">
                  <UserRoundCheck className="h-8 w-8 text-orange" />
                  <p className="mt-5 text-xl font-black">A premium support experience that still feels human.</p>
                  <p className="mt-2 text-sm leading-6 text-navy-soft">
                    Thoughtful onboarding, matched support workers, and practical everyday care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <SectionHeading eyebrow="About Your Care Support" title="Support should feel steady, respectful, and easy to understand.">
            Your Care Support is designed for participants who want disability support that feels
            personal, dignified, and reliable. Services are tailored around each participant's goals,
            daily routines, family needs, and NDIS plan.
          </SectionHeading>

          <p className="mt-6 text-lg leading-8 text-navy-soft">
            The team focuses on trust, communication, and practical everyday assistance. From first
            enquiry to ongoing support reviews, the experience is shaped to help participants feel
            listened to, supported, and more confident in daily life.
          </p>

          <div className="mt-8 grid gap-4">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-4 rounded-2xl bg-white/[0.62] p-4 shadow-card">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-orange" />
                <span className="font-bold text-navy">{point}</span>
              </div>
            ))}
          </div>

          <ButtonLink href="#contact" className="mt-9">
            Talk to our care team
          </ButtonLink>
        </SectionReveal>
      </div>
    </section>
  );
}
