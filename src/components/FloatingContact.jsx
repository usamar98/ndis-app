import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href="tel:1300000000"
        className="focus-ring group grid h-14 w-14 place-items-center rounded-full bg-navy text-white shadow-soft transition hover:-translate-y-1 hover:bg-navy-soft"
        aria-label="Call Your Care Support"
      >
        <Phone className="h-5 w-5 transition group-hover:scale-110" />
      </a>
      <a
        href="https://wa.me/61000000000"
        className="focus-ring group relative grid h-14 w-14 place-items-center rounded-full bg-sage-dark text-white shadow-soft transition hover:-translate-y-1 hover:bg-moss"
        aria-label="WhatsApp style enquiry"
      >
        <span className="absolute inset-0 animate-pulse-soft rounded-full bg-sage/30" />
        <MessageCircle className="relative h-6 w-6 transition group-hover:scale-110" />
      </a>
    </div>
  );
}
