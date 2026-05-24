import { CheckCircle2, HeartHandshake, PlayCircle, ShieldCheck } from 'lucide-react';
import { trustBadges } from '../data/content.jsx';
import SectionReveal from './SectionReveal.jsx';
import { ButtonLink } from './ui.jsx';

function HeroImageCard() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="absolute -left-4 top-12 hidden h-24 w-24 rounded-[2rem] bg-sage/[0.35] blur-xl sm:block" />
      <div className="absolute -right-3 bottom-8 h-28 w-28 rounded-full bg-orange-light/30 blur-2xl" />

      <div className="glass-card relative overflow-hidden rounded-[2.5rem] p-4 sm:p-5">
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#f5dfc5] sm:min-h-[500px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.82),transparent_28%),linear-gradient(145deg,rgba(255,250,241,0.6),rgba(142,169,143,0.18))]" />
          <div className="absolute left-8 top-9 rounded-full bg-white/[0.76] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-sage-dark shadow-card backdrop-blur-md">
            Daily comfort support
          </div>

          <div className="absolute bottom-0 left-1/2 flex w-[86%] -translate-x-1/2 items-end justify-center">
            <div className="relative h-[330px] w-[220px] rounded-t-[110px] bg-gradient-to-b from-orange-light to-clay shadow-soft sm:h-[380px] sm:w-[250px]">
              <div className="absolute -top-16 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-[#7d4a32] shadow-card">
                <div className="absolute bottom-3 left-1/2 h-16 w-20 -translate-x-1/2 rounded-full bg-[#c88b63]" />
              </div>
              <div className="absolute left-1/2 top-24 h-28 w-32 -translate-x-1/2 rounded-[2rem] bg-white/[0.45]" />
            </div>
            <div className="relative -ml-10 h-[300px] w-[190px] rounded-t-[96px] bg-gradient-to-b from-sage to-moss shadow-soft sm:h-[350px] sm:w-[220px]">
              <div className="absolute -top-14 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[#3d2d2a] shadow-card">
                <div className="absolute bottom-2 left-1/2 h-14 w-16 -translate-x-1/2 rounded-full bg-[#a96d4f]" />
              </div>
              <div className="absolute -left-12 top-28 h-16 w-32 rotate-[-22deg] rounded-full bg-[#c88b63]" />
            </div>
          </div>

          <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/70 bg-white/[0.76] p-4 shadow-card backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-orange/[0.15] text-orange">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-black text-navy">Matched support</p>
                  <p className="text-xs font-semibold text-navy-soft">Routine, goals, personality</p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/70 bg-navy/[0.92] p-4 text-white shadow-card backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.12] text-orange-light">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-black">Plan-aware care</p>
                  <p className="text-xs font-semibold text-white/70">Registered NDIS Provider badge placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -left-5 top-1/2 hidden -translate-y-1/2 rounded-[1.5rem] border border-white/70 bg-white/[0.78] p-4 shadow-card backdrop-blur-xl xl:block">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sage/20 text-sage-dark">
              <PlayCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-black text-navy">Calm onboarding</p>
              <p className="text-xs font-semibold text-navy-soft">Start with a conversation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-32">
      <div className="page-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] xl:gap-16">
        <SectionReveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-semibold leading-[1.02] text-navy sm:text-6xl 2xl:text-7xl">
              Support That Feels Personal, Reliable, and Built Around You
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-navy-soft sm:text-xl">
              We help NDIS participants build confidence, independence, and daily comfort through
              personalised disability support services.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#contact">Start Your Support Journey</ButtonLink>
              <ButtonLink href="#services" variant="secondary">
                Explore Services
              </ButtonLink>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {trustBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-3 rounded-full border border-white/70 bg-white/[0.55] px-4 py-3 shadow-card backdrop-blur-xl"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage/20 text-sage-dark">
                      <Icon className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                    <span className="text-sm font-black text-navy">{badge.label}</span>
                    <CheckCircle2 className="ml-auto h-4 w-4 text-orange" />
                  </div>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={120}>
          <HeroImageCard />
        </SectionReveal>
      </div>
    </section>
  );
}
