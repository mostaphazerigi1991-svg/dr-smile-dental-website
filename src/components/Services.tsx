import { useState } from 'react';
import { Clock, CheckCircle2, CalendarPlus, Sparkles } from 'lucide-react';
import { DENTAL_SERVICES } from '../data/dentalData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const CATEGORIES = ['الكل', 'تجميل الأسنان', 'زراعة وجراحة', 'تقويم الأسنان', 'علاج ووقاية'] as const;

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  const filtered =
    selectedCategory === 'الكل'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((item) => item.category === selectedCategory);

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
              <Sparkles className="h-3.5 w-3.5" />
              خدماتنا الطبية المتكاملة
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
              رعاية شاملة لجميع تخصصات طب وتجميل الأسنان
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCategory === category
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-950/5"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                <span className="absolute top-3.5 right-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-teal-800 backdrop-blur">
                  {service.category}
                </span>
                {service.painFree && (
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-bold text-white">
                    <CheckCircle2 className="h-3 w-3" />
                    إجراء بدون ألم
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-teal-800">
                      تبدأ من {service.priceFrom.toLocaleString('ar-SA-u-nu-latn')} دج <span className="text-xs font-semibold text-slate-500">(حوالي {Math.round(service.priceFrom / 250).toLocaleString('en-US')} $)</span>
                    </div>
                  </div>

                  <a
                    href="#booking"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-teal-700"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>احجز الخدمة</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
