import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '../data/content.jsx';
import { ButtonLink } from './ui.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav className="page-shell">
        <div className="glass-card flex min-h-[72px] items-center justify-between rounded-full px-4 py-3 sm:px-5">
          <a href="#home" className="focus-ring flex items-center gap-3 rounded-full">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-lg font-black text-orange-light shadow-card">
              YC
            </span>
            <span className="leading-tight">
              <span className="block text-base font-black text-navy">Your Care Support</span>
              <span className="block text-xs font-semibold text-sage-dark">NDIS provider website</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring rounded-full px-4 py-2 text-sm font-bold text-navy-soft transition hover:bg-white/70 hover:text-navy"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="tel:1300000000"
              className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage-dark transition hover:-translate-y-0.5 hover:bg-sage/30"
              aria-label="Call Your Care Support"
            >
              <Phone className="h-5 w-5" strokeWidth={2.3} />
            </a>
            <ButtonLink href="#contact" icon={null} className="px-5">
              Free consultation
            </ButtonLink>
          </div>

          <button
            type="button"
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="glass-card mt-3 rounded-[28px] p-4 lg:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-2xl px-4 py-3 text-sm font-bold text-navy-soft transition hover:bg-white"
                >
                  {item.label}
                </a>
              ))}
              <ButtonLink href="#contact" className="mt-2" icon={null}>
                Free consultation
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
