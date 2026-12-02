import { useState } from 'react';
import { Menu, X, PhoneCall, CalendarCheck } from 'lucide-react';

const NAV_LINKS = [
  { href: '#services', label: 'الخدمات' },
  { href: '#estimator', label: 'حاسبة العلاج' },
  { href: '#results', label: 'قبل وبعد' },
  { href: '#doctors', label: 'الأطباء' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 text-white shadow-sm shadow-teal-900/15 transition-transform group-hover:scale-105">
            {/* Custom Tooth SVG Emblem */}
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 3.5c-2.3 0-4 2-4 4.8 0 2.5 1.1 4.4 2.1 6.7.9 2.1 1.5 5.5 2.9 5.5 1.1 0 1.6-2.2 2.4-4 .4-.8 1-.8 1.6-.8s1.2 0 1.6.8c.8 1.8 1.3 4 2.4 4 1.4 0 2-3.4 2.9-5.5 1-2.3 2.1-4.2 2.1-6.7 0-2.8-1.7-4.8-4-4.8-1.6 0-2.7.9-4 .9s-2.4-.9-4-.9Z" />
              <path d="M9.5 7.5c.8.6 1.7.9 2.5.9s1.7-.3 2.5-.9" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
              عيادة بسمة النور
            </span>
            <span className="text-[11px] font-medium text-teal-700">
              طب وزراعة وتجميل الأسنان
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:920004820"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-800"
          >
            <PhoneCall className="h-4 w-4 text-teal-700" />
            <span dir="ltr">9200 04820</span>
          </a>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-teal-900/10 transition hover:bg-teal-800"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>احجز موعدك</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
          aria-label="فتح القائمة"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <a
                href="tel:920004820"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
              >
                <PhoneCall className="h-4 w-4 text-teal-700" />
                <span dir="ltr">9200 04820</span>
              </a>
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2.5 text-xs font-bold text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>احجز موعدك</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
