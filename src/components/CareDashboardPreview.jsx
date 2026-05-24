import { Activity, CalendarDays, MoreHorizontal } from 'lucide-react';
import { dashboardItems } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

export default function CareDashboardPreview() {
  return (
    <section className="section-pad">
      <div className="page-shell grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <SectionReveal>
          <SectionHeading eyebrow="Care dashboard preview" title="A visual preview of organised care communication.">
            This mock dashboard is a frontend-only visual preview. It shows how weekly support,
            assigned workers, progress, hours, appointments, and family notes could be presented.
          </SectionHeading>
          <div className="mt-8 rounded-[1.8rem] border border-sage/20 bg-sage/[0.12] p-5 text-sm font-bold leading-6 text-sage-dark">
            Visual preview only. No login, database, admin panel, or real participant data is included.
          </div>
        </SectionReveal>

        <SectionReveal delay={120}>
          <div className="rounded-[2.5rem] bg-navy p-4 shadow-soft">
            <div className="overflow-hidden rounded-[2rem] bg-[#fdf7ed]">
              <div className="flex items-center justify-between border-b border-navy/10 bg-white/70 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange text-white">
                    <Activity className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-black text-navy">Care Week Preview</p>
                    <p className="text-xs font-bold text-navy-soft">Frontend-only mock dashboard</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-navy/5 text-navy"
                  aria-label="Dashboard options preview"
                >
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-2">
                {dashboardItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`rounded-[1.5rem] border border-navy/[0.08] bg-white/[0.76] p-5 shadow-sm ${
                        index === 0 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/[0.18] text-sage-dark">
                          <Icon className="h-5 w-5" />
                        </span>
                        {index === 2 ? (
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-oat">
                            <div className="h-full w-[72%] rounded-full bg-orange" />
                          </div>
                        ) : null}
                      </div>
                      <p className="mt-5 text-sm font-bold text-navy-soft">{item.label}</p>
                      <p className="mt-1 text-2xl font-black text-navy">{item.value}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mx-5 mb-5 rounded-[1.5rem] bg-navy p-5 text-white">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-orange-light" />
                  <p className="font-black">Upcoming appointments</p>
                </div>
                <div className="mt-4 grid gap-3">
                  {['Community access - Wednesday 10:00 am', 'Family check-in - Friday 3:30 pm'].map((item) => (
                    <div key={item} className="rounded-2xl bg-white/[0.09] px-4 py-3 text-sm font-semibold text-white/[0.78]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
