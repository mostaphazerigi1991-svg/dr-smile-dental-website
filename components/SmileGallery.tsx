import { useState } from 'react';
import { MoveHorizontal, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { SMILE_CASES } from '../data/dentalData';

export default function SmileGallery() {
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({
    'case-1': 52,
    'case-2': 48,
  });

  const handleSlide = (id: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section id="results" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800">
            <Sparkles className="h-3.5 w-3.5" />
            قبل وبعد العلاج
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
            نتائج طبيعية لابتسامات مراجعينا
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            اسحب المؤشر يميناً أو يساراً لمقارنة النتيجة قبل وبعد إجراءات التجميل والتبييض.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {SMILE_CASES.map((item) => {
            const split = sliderValues[item.id] ?? 50;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                {/* Interactive Before/After Comparison Canvas */}
                <div className="relative h-64 w-full select-none overflow-hidden bg-slate-100 sm:h-72">
                  {/* After Image (Full Bright Natural Smile) */}
                  <img
                    src={item.image}
                    alt={`${item.title} بعد العلاج`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />

                  {/* Before Overlay Layer (Clipped by slider %) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} قبل العلاج`}
                      className="h-full w-full object-cover"
                      style={{ filter: item.beforeFilter }}
                      draggable={false}
                    />
                  </div>

                  {/* Labels */}
                  <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    قبل العلاج
                  </span>
                  <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-teal-700/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    بعد العلاج
                  </span>

                  {/* Divider Line & Handle */}
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                    style={{ right: `${split}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-teal-700 text-white shadow-lg">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Range Input Overlay */}
                  <input
                    type="range"
                    min={10}
                    max={90}
                    value={split}
                    onChange={(e) => handleSlide(item.id, Number(e.target.value))}
                    aria-label="مقارنة قبل وبعد العلاج"
                    dir="rtl"
                    className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                  />
                </div>

                {/* Case Details */}
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-teal-700">
                    <span>{item.treatment}</span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.details.map((d) => (
                      <span
                        key={d}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-teal-100 bg-teal-50/40 p-4">
                    <div className="flex items-start gap-2.5">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <div>
                        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                          "{item.patientQuote}"
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-slate-500">
                          <span>— {item.patientName}</span>
                          <span className="text-teal-700">بإشراف {item.doctor}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
