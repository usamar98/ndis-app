import { contactActions } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';

export default function QuickContactStrip() {
  return (
    <section aria-label="Quick contact options" className="relative z-10">
      <div className="page-shell">
        <SectionReveal>
          <div className="glass-card grid overflow-hidden rounded-[2rem] p-2 sm:grid-cols-2 lg:grid-cols-4">
            {contactActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  className={`focus-ring group flex items-center gap-4 rounded-[1.5rem] p-5 transition hover:-translate-y-0.5 hover:bg-white/[0.78] ${
                    index === 0 ? 'bg-navy text-white hover:bg-navy-soft' : 'text-navy'
                  }`}
                >
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition group-hover:scale-105 ${
                      index === 0 ? 'bg-orange text-white' : 'bg-orange/[0.12] text-orange'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.35} />
                  </span>
                  <span>
                    <span className="block text-base font-black">{action.label}</span>
                    <span className={`mt-1 block text-sm ${index === 0 ? 'text-white/[0.72]' : 'text-navy-soft'}`}>
                      {action.detail}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
