import { Mail, MapPin, Phone } from 'lucide-react';
import { navItems, serviceAreas } from '../data/content.jsx';

export default function Footer() {
  return (
    <footer className="bg-[#111d2e] text-white">
      <div className="page-shell py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-orange text-lg font-black">
                YC
              </span>
              <div>
                <p className="text-xl font-black">Your Care Support</p>
                <p className="text-sm font-semibold text-white/[0.58]">Australian NDIS provider website</p>
              </div>
            </div>
            <p className="mt-6 max-w-md leading-7 text-white/[0.64]">
              Frontend-only premium website concept for a disability support provider. Replace
              placeholder details with verified business information before publishing.
            </p>
            <div className="mt-6 grid gap-3 text-sm font-semibold text-white/[0.72]">
              <a className="focus-ring flex items-center gap-3 rounded-full" href="tel:1300000000">
                <Phone className="h-4 w-4 text-orange-light" />
                1300 000 000
              </a>
              <a className="focus-ring flex items-center gap-3 rounded-full" href="mailto:hello@yourcaresupport.com.au">
                <Mail className="h-4 w-4 text-orange-light" />
                hello@yourcaresupport.com.au
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-orange-light">Service areas</h3>
            <div className="mt-5 grid gap-3">
              {serviceAreas.map((area) => (
                <div key={area} className="flex items-center gap-3 text-white/[0.68]">
                  <MapPin className="h-4 w-4 text-sage" />
                  {area}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-orange-light">Links</h3>
            <div className="mt-5 grid gap-3">
              {[...navItems, { label: 'Privacy Policy', href: '#contact' }].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="focus-ring w-fit rounded-full text-white/[0.68] transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/[0.48]">
          Copyright 2026 Your Care Support. Placeholder website content only.
        </div>
      </div>
    </footer>
  );
}
