import {
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Clock,
  Calculator,
  Award,
} from 'lucide-react';
import { INSURANCE_PARTNERS } from '../data/dentalData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F6FBFA] to-[#F8FAFC] pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      {/* Subtle clinical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Right Content (RTL) */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3.5 py-1.5 text-xs font-bold text-teal-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>مواعيد فورية متاحة اليوم • طوارئ الأسنان</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.28] text-slate-900 sm:text-5xl">
              ابتسامة صحية ومشرقة{' '}
              <span className="text-teal-700">بعناية طبية لطيفة</span> وبدون ألم
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              نجمع بين خبرة استشاريي طب وتجميل الأسنان وأحدث التقنيات الرقمية (الأشعة ثلاثية
              الأبعاد والتصميم الرقمي للابتسامة) لنمنحك تجربة علاج مريحة ونتائج طبيعية تدوم
              لسنوات.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-900/15 transition hover:bg-teal-800"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>احجز موعدك الآن</span>
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50/40"
              >
                <Calculator className="h-4 w-4 text-teal-700" />
                <span>احسب تكلفة علاجك</span>
              </a>
            </div>

            {/* Key Guarantees */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-teal-700" />
                <div className="text-xs leading-snug">
                  <div className="font-bold text-slate-900">تعقيم Class B</div>
                  <div className="text-slate-500">معايير أوروبية 100%</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3">
                <Sparkles className="h-5 w-5 shrink-0 text-teal-700" />
                <div className="text-xs leading-snug">
                  <div className="font-bold text-slate-900">تخدير بدون ألم</div>
                  <div className="text-slate-500">تخدير إلكتروني لطيف</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3">
                <Clock className="h-5 w-5 shrink-0 text-teal-700" />
                <div className="text-xs leading-snug">
                  <div className="font-bold text-slate-900">تقسيط 0% فوائد</div>
                  <div className="text-slate-500">عبر تابي وتمارا</div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-teal-950/10">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="https://images.pexels.com/photos/5355723/pexels-photo-5355723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="طبيب أسنان يشرح خطة العلاج لمراجع في عيادة حديثة"
                  className="h-[320px] w-full object-cover sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                {/* Floating Bottom Info inside Image */}
                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-4 backdrop-blur-md shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          4.9 / 5
                        </span>
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">أكثر من 1,850 مراجعاً سعيداً بالرياض</p>
                    </div>
                  </div>
                  <a
                    href="#booking"
                    className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-teal-700"
                  >
                    كشف واستشارة سريعة
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Insurance & Installment Partners Strip */}
        <div className="mt-12 rounded-2xl border border-slate-200/80 bg-white px-5 py-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <span className="shrink-0 text-xs font-bold text-slate-500">
              شركاء التأمين الطبي وخيارات الدفع:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {INSURANCE_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
