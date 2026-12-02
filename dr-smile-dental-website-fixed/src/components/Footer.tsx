import { PhoneCall, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 3.5c-2.3 0-4 2-4 4.8 0 2.5 1.1 4.4 2.1 6.7.9 2.1 1.5 5.5 2.9 5.5 1.1 0 1.6-2.2 2.4-4 .4-.8 1-.8 1.6-.8s1.2 0 1.6.8c.8 1.8 1.3 4 2.4 4 1.4 0 2-3.4 2.9-5.5 1-2.3 2.1-4.2 2.1-6.7 0-2.8-1.7-4.8-4-4.8-1.6 0-2.7.9-4 .9s-2.4-.9-4-.9Z" />
                </svg>
              </span>
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  عيادة بسمة النور
                </div>
                <div className="text-xs text-teal-300">طب وزراعة وتجميل الأسنان</div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              نلتزم بتقديم أعلى معايير الجودة الطبية والتعقيم الأوروبي لابتسامة صحية تدوم مدى
              الحياة. مرخصة من وزارة الصحة السعودية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold text-white">روابط سريعة</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-teal-300">
                  خدمات طب وتجميل الأسنان
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-teal-300">
                  حاسبة تكلفة العلاج والتقسيط
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-teal-300">
                  نتائج قبل وبعد العلاج
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-teal-300">
                  فريق الأطباء والاستشاريين
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-teal-300">
                  حجز موعد إلكتروني فوري
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-sm font-bold text-white">معلومات التواصل</h4>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-teal-400" />
                <span dir="ltr">9200 04820</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-400" />
                <span>طريق الملك فهد، حي العليا، الرياض</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-teal-400" />
                <span>السبت – الخميس: 9:30 ص – 10:00 م</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} عيادة بسمة النور لطب الأسنان. جميع الحقوق محفوظة.</p>
          <p>ترخيص وزارة الصحة رقم 140982-RYD</p>
        </div>
      </div>
    </footer>
  );
}
