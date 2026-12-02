import { useState, useEffect, useMemo } from 'react';
import {
  CalendarCheck,
  Clock,
  MapPin,
  PhoneCall,
  CheckCircle2,
  User,
  Stethoscope,
  AlertCircle,
} from 'lucide-react';
import { DENTAL_SERVICES, DOCTORS } from '../data/dentalData';

interface BookingSectionProps {
  preselectedService: string;
  preselectedDoctor: string;
  preselectedNotes: string;
}

const TIME_SLOTS = [
  '10:00 ص',
  '11:30 ص',
  '01:00 م',
  '04:00 م',
  '05:30 م',
  '07:00 م',
  '08:30 م',
];

const VISIT_TYPES = ['كشف واستشارة', 'زيارة علاجية', 'حالة طوارئ (ألم حاد)'] as const;

export default function BookingSection({
  preselectedService,
  preselectedDoctor,
  preselectedNotes,
}: BookingSectionProps) {
  const upcomingDays = useMemo(() => {
    const days: { value: string; dayName: string; dateLabel: string }[] = [];
    const today = new Date();
    const dayFormatter = new Intl.DateTimeFormat('ar-SA-u-nu-latn', { weekday: 'short' });
    const dateFormatter = new Intl.DateTimeFormat('ar-SA-u-nu-latn', { day: 'numeric', month: 'short' });

    for (let i = 0; i < 5; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push({
        value: d.toISOString().split('T')[0],
        dayName: i === 0 ? 'اليوم' : i === 1 ? 'غداً' : dayFormatter.format(d),
        dateLabel: dateFormatter.format(d),
      });
    }
    return days;
  }, []);

  const [service, setService] = useState(preselectedService || DENTAL_SERVICES[0].title);
  const [doctor, setDoctor] = useState(preselectedDoctor || 'أي طبيب متاح');
  const [visitType, setVisitType] = useState<string>('كشف واستشارة');
  const [selectedDate, setSelectedDate] = useState(upcomingDays[0].value);
  const [selectedTime, setSelectedTime] = useState('05:30 م');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(preselectedNotes || '');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDoctor) setDoctor(preselectedDoctor);
  }, [preselectedDoctor]);

  useEffect(() => {
    if (preselectedNotes) setNotes(preselectedNotes);
  }, [preselectedNotes]);

  const selectedDayObj = upcomingDays.find((d) => d.value === selectedDate) || upcomingDays[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`BN-${randomCode}`);
  };

  return (
    <section id="booking" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-teal-950/5 lg:grid lg:grid-cols-12">
          {/* Clinic Info Column */}
          <div className="flex flex-col justify-between bg-gradient-to-b from-teal-800 to-slate-900 p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-teal-200">
                <CalendarCheck className="h-3.5 w-3.5" />
                حجز إلكتروني فوري
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                احجز موعدك في أقل من دقيقة
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-teal-50/80">
                اختر اليوم والوقت المناسب لك وسنقوم بتأكيد الموعد فوراً عبر رسالة نصية وواتساب دون
                أي رسوم حجز مسبقة.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-white">موقع العيادة</div>
                    <div className="text-xs text-teal-100/80">
                      طريق الملك فهد، حي العليا، برج النور الطبي – الدور الثالث، الرياض
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-white">ساعات العمل</div>
                    <div className="text-xs text-teal-100/80">
                      السبت – الخميس: 9:30 صباحاً حتى 10:00 مساءً
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-bold text-white">الرقم الموحد والطوارئ</div>
                    <div className="text-xs text-teal-100/80" dir="ltr">
                      9200 04820 • +966 55 820 4000
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <p className="text-xs leading-relaxed text-amber-50">
                  <strong>تواجه ألماً مفاجئاً في الأسنان؟</strong> اختر "حالة طوارئ" في النموذج
                  لأولوية الدخول الفوري في نفس اليوم.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Booking Form */}
          <div className="p-8 sm:p-10 lg:col-span-7">
            {bookingRef ? (
              <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <span className="mt-4 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800 border border-teal-200">
                  رقم الحجز: {bookingRef}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                  تم تأكيد حجز موعدك بنجاح!
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  أهلاً بك يا <strong>{patientName}</strong>، تم تسجيل موعدك وسنرسل لك تذكيراً عبر
                  الواتساب على الرقم <span dir="ltr" className="font-bold text-slate-800">{phone}</span>.
                </p>

                <div className="mt-6 w-full max-w-md rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-right text-sm space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">الخدمة:</span>
                    <span className="font-bold text-slate-900">{service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">الطبيب:</span>
                    <span className="font-bold text-slate-900">{doctor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">نوع الزيارة:</span>
                    <span className="font-bold text-teal-700">{visitType}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2.5">
                    <span className="text-slate-500">الموعد:</span>
                    <span className="font-bold text-slate-900">
                      {selectedDayObj.dayName} ({selectedDayObj.dateLabel}) – {selectedTime}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingRef(null);
                    setPatientName('');
                    setPhone('');
                    setNotes('');
                  }}
                  className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  حجز موعد آخر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Visit Type */}
                <div>
                  <label className="block text-xs font-bold text-slate-700">نوع الزيارة</label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {VISIT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVisitType(type)}
                        className={`rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                          visitType === type
                            ? type.includes('طوارئ')
                              ? 'bg-rose-600 text-white'
                              : 'bg-teal-700 text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service & Doctor */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
                    >
                      <Stethoscope className="h-3.5 w-3.5 text-teal-700" />
                      الخدمة المطلوبة
                    </label>
                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    >
                      {DENTAL_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="كشف واستشارة شاملة">كشف واستشارة شاملة</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-doctor"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
                    >
                      <User className="h-3.5 w-3.5 text-teal-700" />
                      الطبيب المفضل
                    </label>
                    <select
                      id="booking-doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    >
                      <option value="أي طبيب متاح">أي طبيب متاح (أقرب موعد)</option>
                      {DOCTORS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} – {d.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date Picker Pills */}
                <div>
                  <label className="block text-xs font-bold text-slate-700">اختر اليوم</label>
                  <div className="mt-2 grid grid-cols-5 gap-2">
                    {upcomingDays.map((day) => (
                      <button
                        key={day.value}
                        type="button"
                        onClick={() => setSelectedDate(day.value)}
                        className={`flex flex-col items-center rounded-xl border py-2.5 text-center transition ${
                          selectedDate === day.value
                            ? 'border-teal-700 bg-teal-50 text-teal-900 ring-1 ring-teal-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-bold">{day.dayName}</span>
                        <span className="mt-0.5 text-[11px] text-slate-500">{day.dateLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-xs font-bold text-slate-700">الأوقات المتاحة</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                          selectedTime === slot
                            ? 'bg-slate-900 text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Patient Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="patient-name" className="block text-xs font-bold text-slate-700">
                      اسم المراجع *
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="مثال: محمد العتيبي"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-700">
                      رقم الجوال (واتساب) *
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05X XXX XXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-right text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="booking-notes" className="block text-xs font-bold text-slate-700">
                    ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="هل لديك تأمين طبي أو ملاحظات خاصة ترغب بإبلاغ الطبيب بها؟"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-teal-900/15 transition hover:bg-teal-800"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>تأكيد حجز الموعد الآن</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
