import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-pad">
      <div className="page-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <SectionReveal>
          <SectionHeading eyebrow="FAQ" title="Questions families, participants, and coordinators often ask.">
            These accordion items use local frontend state only and can be edited for the provider's
            actual policies and service areas.
          </SectionHeading>
        </SectionReveal>

        <div className="grid gap-4">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <SectionReveal key={faq.question} delay={index * 50}>
                <article className="glass-card overflow-hidden rounded-[1.6rem]">
                  <button
                    type="button"
                    className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span className="text-lg font-black text-navy">{faq.question}</span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange/[0.12] text-orange transition ${
                        open ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-base leading-7 text-navy-soft">{faq.answer}</p>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
