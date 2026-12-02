import { useState, useMemo } from 'react';
import { Calculator, Check, Plus, Minus, CalendarCheck, Sparkles, RotateCcw } from 'lucide-react';
import { ESTIMATOR_TREATMENTS } from '../data/dentalData';

interface TreatmentEstimatorProps {
  onApplyPlanToBooking: (planSummary: string) => void;
}

export default function TreatmentEstimator({ onApplyPlanToBooking }: TreatmentEstimatorProps) {
  const [selected, setSelected] = useState<Record<string, number>>({
    'est-cleaning': 1,
    'est-whitening': 1,
  });

  const toggleTreatment = (id: string, defaultCount: number) => {
    setSelected((prev) => {
      if (prev[id]) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: defaultCount };
    });
  };

  const updateCount = (id: string, delta: number, maxCount: number) => {
    setSelected((prev) => {
      const current = prev[id] || 1;
      const next = Math.min(maxCount, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  const { totalCost, monthlyInstallment, estimatedVisits, chosenItems } = useMemo(() => {
    let cost = 0;
    let visits = 0;
    const list: string[] = [];

    ESTIMATOR_TREATMENTS.forEach((t) => {
      const qty = selected[t.id];
      if (qty) {
        cost += t.unitPrice * qty;
        visits += t.visits;
        list.push(t.countable ? `${t.title} (${qty} ${t.unitLabel})` : t.title);
      }
    });

    return {
      totalCost: cost,
      monthlyInstallment: Math.round(cost / 4),
      estimatedVisits: visits,
      chosenItems: list,
    };
  }, [selected]);

  const handleBookPlan = () => {
    const summary =
      chosenItems.length > 0
        ? `خطة علاجية مخصصة: ${chosenItems.join(' + ')} (التكلفة التقديرية: ${totalCost.toLocaleString('ar-SA-u-nu-latn')} دج / حوالي ${Math.round(totalCost / 250).toLocaleString('en-US')} $)`
        : 'كشف واستشارة شاملة للأسنان';
    onApplyPlanToBooking(summary);
  };

  return (
    <section id="estimator" className="border-y border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800">
            <Calculator className="h-3.5 w-3.5" />
            شفافية تامة في الأسعار
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
            حاسبة خطة العلاج والابتسامة
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            اختر الإجراءات التي ترغب بها لمعرفة التكلفة التقديرية وخطة التقسيط بدون فوائد قبل
            زيارتك للعيادة.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Selectable Treatments List */}
          <div className="space-y-3 lg:col-span-7">
            {ESTIMATOR_TREATMENTS.map((item) => {
              const qty = selected[item.id] || 0;
              const isSelected = qty > 0;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50/40 shadow-sm'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTreatment(item.id, item.defaultCount)}
                    className="flex flex-1 items-start gap-3.5 text-right"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                        isSelected
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    {item.countable && isSelected && (
                      <div className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-white px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateCount(item.id, -1, item.maxCount)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                          aria-label="تقليل العدد"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[3rem] text-center text-xs font-bold text-slate-900">
                          {qty} {item.unitLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCount(item.id, 1, item.maxCount)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                          aria-label="زيادة العدد"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="text-left">
                      <div className="font-display text-base font-extrabold text-teal-800">
                        {(item.unitPrice * (isSelected ? qty : 1)).toLocaleString('ar-SA-u-nu-latn')} دج
                      </div>
                      {item.countable && (
                        <div className="text-[11px] text-slate-400">
                          {item.unitPrice.toLocaleString('ar-SA-u-nu-latn')} دج / {item.unitLabel}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-teal-400" />
                  <h3 className="font-display text-lg font-bold">ملخص خطتك التقديرية</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected({})}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-200 hover:bg-white/20"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>مسح</span>
                </button>
              </div>

              {/* Selected Pills */}
              <div className="mt-5">
                {chosenItems.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-xs text-slate-400">
                    اختر إجراءً واحداً أو أكثر من القائمة لحساب التكلفة التقديرية.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {chosenItems.map((label) => (
                      <li
                        key={label}
                        className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs text-slate-200"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Totals */}
              <div className="mt-6 space-y-3 rounded-2xl bg-white/5 p-4 border border-white/10">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-300">التكلفة التقديرية الإجمالية</span>
                  <span className="font-display text-3xl font-extrabold text-teal-300">
                    {totalCost.toLocaleString('ar-SA-u-nu-latn')}{' '}
                    <span className="text-sm font-semibold text-white">دج</span>
                    <span className="block text-sm font-semibold text-teal-100">حوالي {Math.round(totalCost / 250).toLocaleString('en-US')} $</span>
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <span className="text-slate-300">تقسيط تابي / تمارا (4 دفعات 0%)</span>
                  <span className="font-bold text-amber-300">
                    {monthlyInstallment.toLocaleString('ar-SA-u-nu-latn')} دج / شهرياً (حوالي {Math.round(monthlyInstallment / 250).toLocaleString('en-US')} $)
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">عدد الزيارات التقريبي</span>
                  <span className="font-bold text-white">
                    {estimatedVisits === 0 ? '—' : `${estimatedVisits} زيارة`}
                  </span>
                </div>
              </div>

              <a
                href="#booking"
                onClick={handleBookPlan}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-teal-400"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>احجز استشارة بهذه الخطة</span>
              </a>

              <p className="mt-3 text-center text-[11px] text-slate-400">
                * الأسعار تقديرية وقد يتم تطبيق خصومات إضافية أو تغطية التأمين الطبي بعد الفحص.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
