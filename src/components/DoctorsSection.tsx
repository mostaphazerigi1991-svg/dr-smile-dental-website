import { Star, Calendar, Award, ShieldCheck } from 'lucide-react';
import { DOCTORS, REVIEWS } from '../data/dentalData';

interface DoctorsSectionProps {
  onBookDoctor: (doctorName: string, defaultService: string) => void;
}

export default function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="border-y border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-teal-700">نخبة الاستشاريين والأخصائيين</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
              فريق طبي يجمع بين الخبرة واللمسة اللطيفة
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            أطباؤنا معتمدون من الهيئة السعودية للتخصصات الصحية وحاصلون على زمالات عالمية في أدق
            تخصصات طب الأسنان.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] transition hover:-translate-y-1 hover:border-teal-300 hover:bg-white hover:shadow-xl hover:shadow-teal-950/5"
            >
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{doc.rating}</span>
                </div>
                <div className="absolute right-3 bottom-3 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                  {doc.experience}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900">{doc.name}</h3>
                  <p className="mt-0.5 text-xs font-bold text-teal-700">{doc.role}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{doc.credentials}</p>

                  <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-teal-600" />
                    <span>أيام التواجد: {doc.days}</span>
                  </div>
                </div>

                <a
                  href="#booking"
                  onClick={() => onBookDoctor(doc.name, doc.defaultService)}
                  className="mt-5 block w-full rounded-xl bg-slate-900 py-2.5 text-center text-xs font-bold text-white transition hover:bg-teal-700"
                >
                  حجز موعد مع الطبيب
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Patient Testimonials Strip */}
        <div className="mt-16 border-t border-slate-200/80 pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  ماذا يقول مراجعونا؟
                </h3>
                <p className="text-xs text-slate-500">تقييمات موثقة من مرضى العيادة في الرياض</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4" />
              <span>مرخصة ومعتمدة من وزارة الصحة السعودية</span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(review.rating)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">{review.date}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">"{review.comment}"</p>
                </div>

                <div className="mt-5 border-t border-slate-200/70 pt-3.5">
                  <div className="text-sm font-bold text-slate-900">{review.name}</div>
                  <div className="text-xs text-teal-700">{review.treatment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
