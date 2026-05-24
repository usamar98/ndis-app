import { Quote } from 'lucide-react';
import { testimonials } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

export default function Testimonials() {
  return (
    <section className="section-pad bg-linen/75">
      <div className="page-shell">
        <SectionReveal>
          <SectionHeading eyebrow="Testimonials" title="Calm, practical support people can feel." align="center">
            Realistic placeholder feedback using initials only, ready for a business owner to edit
            with approved testimonials later.
          </SectionHeading>
        </SectionReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <SectionReveal key={testimonial.name} delay={index * 90}>
              <article className="glass-card h-full rounded-[2rem] p-7 transition hover:-translate-y-1 hover:bg-white/[0.78] hover:shadow-soft">
                <Quote className="h-9 w-9 text-orange" />
                <p className="mt-7 text-lg leading-8 text-navy-soft">"{testimonial.quote}"</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-13 w-13 place-items-center rounded-full bg-navy text-base font-black text-orange-light">
                    {testimonial.name}
                  </div>
                  <div>
                    <p className="font-black text-navy">{testimonial.name}</p>
                    <p className="text-sm font-semibold text-sage-dark">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
