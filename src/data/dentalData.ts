export interface DentalService {
  id: string;
  title: string;
  category: 'تجميل الأسنان' | 'زراعة وجراحة' | 'تقويم الأسنان' | 'علاج ووقاية';
  description: string;
  duration: string;
  priceFrom: number;
  painFree: boolean;
  highlights: string[];
  image: string;
}

export interface EstimatorTreatment {
  id: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  unitLabel: string;
  countable: boolean;
  maxCount: number;
  defaultCount: number;
  visits: number;
}

export interface SmileCase {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  doctor: string;
  patientQuote: string;
  patientName: string;
  image: string;
  beforeFilter: string;
  details: string[];
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  credentials: string;
  days: string;
  rating: string;
  image: string;
  defaultService: string;
}

export interface Review {
  id: string;
  name: string;
  treatment: string;
  date: string;
  rating: number;
  comment: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'veneers',
    title: 'عدسات الفينير وابتسامة هوليوود',
    category: 'تجميل الأسنان',
    description:
      'تصميم رقمي ثلاثي الأبعاد للابتسامة (DSD) باستخدام قشور خزفية ألمانية فائقة الرقة دون برد مؤلم للأسنان.',
    duration: 'جلستان (5 أيام)',
    priceFrom: 80000,
    painFree: true,
    highlights: ['معاينة الابتسامة قبل التنفيذ', 'خزف E-max السويسري الأصلي', 'ضمان 10 سنوات على اللون'],
    image:
      'https://images.pexels.com/photos/12474261/pexels-photo-12474261.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'whitening',
    title: 'تبييض الأسنان بالليزر (Zoom 4)',
    category: 'تجميل الأسنان',
    description:
      'جلسة تبييض آمنة وفعالة تمنحك تفتيحاً فورياً يصل إلى 8 درجات مع جل حماية ضد حساسية الأسنان.',
    duration: '45 دقيقة',
    priceFrom: 43300,
    painFree: true,
    highlights: ['نتائج فورية من أول جلسة', 'حماية كاملة للثة والمينا', 'تلميع مجاني قبل التبييض'],
    image:
      'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'implants',
    title: 'زراعة الأسنان السويسرية الفورية',
    category: 'زراعة وجراحة',
    description:
      'تعويض الأسنان المفقودة بزراعات تيتانيوم سويسرية وألمانية باستخدام التوجيه الرقمي ثلاثي الأبعاد بدقة متناهية.',
    duration: '30 دقيقة للزرعة',
    priceFrom: 226700,
    painFree: true,
    highlights: ['زراعات Straumann السويسرية', 'تخطيط بالأشعة ثلاثية الأبعاد CBCT', 'تاج زيركون مطابق للون الطبيعي'],
    image:
      'https://images.pexels.com/photos/6812554/pexels-photo-6812554.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'aligners',
    title: 'التقويم الشفاف (Invisalign)',
    category: 'تقويم الأسنان',
    description:
      'قوالب شفافة مخصصة وغير مرئية لتصحيح اصطفاف الأسنان براحة تامة وإمكانية إزالتها عند الأكل والتنظيف.',
    duration: '6 – 14 شهراً',
    priceFrom: 566700,
    painFree: true,
    highlights: ['مسح رقمي iTero بدون طبعات تقليدية', 'رؤية النتيجة النهائية بالمحاكاة', 'متابعة شهرية مرنة'],
    image:
      'https://images.pexels.com/photos/5355723/pexels-photo-5355723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'root-canal',
    title: 'علاج العصب بالميكروسكوب بدون ألم',
    category: 'علاج ووقاية',
    description:
      'علاج دقيق لقنوات الجذور في جلسة واحدة باستخدام الميكروسكوب الطبي وأجهزة قياس الطول الإلكترونية.',
    duration: '60 دقيقة',
    priceFrom: 50000,
    painFree: true,
    highlights: ['تخدير موضعي إلكتروني لطيف', 'حشوات تجميلية مطابقة للسن', 'نسبة نجاح تتجاوز 98%'],
    image:
      'https://images.pexels.com/photos/5355698/pexels-photo-5355698.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'cleaning',
    title: 'تنظيف الجير وتلميع الأسنان (AirFlow)',
    category: 'علاج ووقاية',
    description:
      'تنظيف عميق ومريح بتقنية الإيرفلو السويسرية لإزالة التصبغات والجير وحماية اللثة من الالتهابات.',
    duration: '35 دقيقة',
    priceFrom: 16700,
    painFree: true,
    highlights: ['إزالة تصبغات القهوة والشاي بلطف', 'فحص شامل للأسنان واللثة', 'جلسة فلورايد وقائية'],
    image:
      'https://images.pexels.com/photos/6627353/pexels-photo-6627353.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
];

export const ESTIMATOR_TREATMENTS: EstimatorTreatment[] = [
  {
    id: 'est-cleaning',
    title: 'تنظيف وتلميع AirFlow + فحص شامل',
    subtitle: 'جلسة وقائية شاملة مع أشعة بانوراما',
    unitPrice: 16700,
    unitLabel: 'جلسة',
    countable: false,
    maxCount: 1,
    defaultCount: 1,
    visits: 1,
  },
  {
    id: 'est-whitening',
    title: 'تبييض بالليزر Zoom 4',
    subtitle: 'تفتيح فوري مع جل ضد الحساسية',
    unitPrice: 43300,
    unitLabel: 'جلسة',
    countable: false,
    maxCount: 1,
    defaultCount: 1,
    visits: 1,
  },
  {
    id: 'est-veneer',
    title: 'عدسات فينير خزفية E-max',
    subtitle: 'سعر السن الواحد (يُوصى بـ 6 إلى 16 سناً)',
    unitPrice: 80000,
    unitLabel: 'سن',
    countable: true,
    maxCount: 16,
    defaultCount: 6,
    visits: 2,
  },
  {
    id: 'est-implant',
    title: 'زراعة سن سويسرية مع التاج',
    subtitle: 'شامل الزرعة والدعامة وتاج الزيركون',
    unitPrice: 226700,
    unitLabel: 'زرعة',
    countable: true,
    maxCount: 6,
    defaultCount: 1,
    visits: 3,
  },
  {
    id: 'est-aligners',
    title: 'تقويم شفاف Invisalign',
    subtitle: 'خطة كاملة للفكين مع المتابعة',
    unitPrice: 566700,
    unitLabel: 'خطة',
    countable: false,
    maxCount: 1,
    defaultCount: 1,
    visits: 6,
  },
  {
    id: 'est-root',
    title: 'علاج عصب وحشوة تجميلية',
    subtitle: 'بالميكروسكوب الطبي في جلسة واحدة',
    unitPrice: 50000,
    unitLabel: 'سن',
    countable: true,
    maxCount: 4,
    defaultCount: 1,
    visits: 1,
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-1',
    title: 'تبييض ليزر + تجميل الحواف الأمامية',
    treatment: 'تبييض Zoom 4 وترميم تجميلي',
    duration: 'جلسة واحدة (60 دقيقة)',
    doctor: 'د. طارق المنصور',
    patientQuote: 'كنت أخشى من حساسية الأسنان بعد التبييض، لكن النتيجة طبيعية جداً ولم أشعر بأي ألم.',
    patientName: 'نورة العبدالله',
    image:
      'https://images.pexels.com/photos/12474261/pexels-photo-12474261.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    beforeFilter: 'sepia(0.55) saturate(1.15) brightness(0.88) contrast(0.95)',
    details: ['تفتيح 7 درجات طبيعية', 'تعديل تماثل القواطع الأمامية', 'بدون أي تحضير أو برد'],
  },
  {
    id: 'case-2',
    title: 'تصميم ابتسامة طبيعية بـ 10 عدسات فينير',
    treatment: 'فينير E-max فائق الرقة',
    duration: '5 أيام (جلستان)',
    doctor: 'د. طارق المنصور',
    patientQuote: 'أكثر ما أعجبني أنني جربت شكل الابتسامة رقمياً قبل التركيب واللون يبدو طبيعياً بالكامل.',
    patientName: 'فيصل الدوسري',
    image:
      'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    beforeFilter: 'sepia(0.6) saturate(0.9) brightness(0.84) contrast(0.92)',
    details: ['درجة لون BL3 الطبيعية', 'إغلاق الفراغات الأمامية بدقة', 'تصميم متناسق مع ملامح الوجه'],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-tariq',
    name: 'د. طارق المنصور',
    role: 'استشاري تجميل وترميم الأسنان',
    specialty: 'ابتسامة هوليوود والتركيبات التجميلية',
    experience: '14 سنة خبرة',
    credentials: 'البورد السعودي والزمالة الألمانية في التجميل الرقمي',
    days: 'السبت – الأربعاء',
    rating: '4.9',
    image:
      'https://images.pexels.com/photos/37458054/pexels-photo-37458054.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    defaultService: 'عدسات الفينير وابتسامة هوليوود',
  },
  {
    id: 'dr-sara',
    name: 'د. سارة القحطاني',
    role: 'أخصائية تقويم الأسنان والفكين',
    specialty: 'التقويم الشفاف Invisalign وتقويم اليافعين',
    experience: '11 سنة خبرة',
    credentials: 'ماجستير تقويم الأسنان – جامعة الملك سعود',
    days: 'الأحد – الخميس',
    rating: '5.0',
    image:
      'https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    defaultService: 'التقويم الشفاف (Invisalign)',
  },
  {
    id: 'dr-khalid',
    name: 'د. خالد الحربي',
    role: 'استشاري جراحة الفم وزراعة الأسنان',
    specialty: 'الزراعة الفورية وخلع ضرس العقل الجراحي',
    experience: '16 سنة خبرة',
    credentials: 'الزمالة البريطانية في جراحة الفم والوجه والفكين',
    days: 'السبت – الثلاثاء',
    rating: '4.9',
    image:
      'https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    defaultService: 'زراعة الأسنان السويسرية الفورية',
  },
  {
    id: 'dr-reem',
    name: 'د. ريم العتيبي',
    role: 'أخصائية علاج العصب وطب أسنان الأطفال',
    specialty: 'علاج الجذور بالميكروسكوب والعناية اللطيفة للأطفال',
    experience: '9 سنوات خبرة',
    credentials: 'البورد العربي في علاج جذور وعصب الأسنان',
    days: 'الأحد – الخميس',
    rating: '5.0',
    image:
      'https://images.pexels.com/photos/40436465/pexels-photo-40436465.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    defaultService: 'علاج العصب بالميكروسكوب بدون ألم',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'سلمان الشهري',
    treatment: 'زراعة الأسنان الفورية',
    date: 'منذ أسبوعين',
    rating: 5,
    comment:
      'تجربة راقية بكل معنى الكلمة. د. خالد شرح لي خطة الزراعة بالأشعة ثلاثية الأبعاد والعملية لم تستغرق نصف ساعة بدون أي ألم يذكر.',
  },
  {
    id: 'rev-2',
    name: 'العنود الغامدي',
    treatment: 'التقويم الشفاف',
    date: 'منذ شهر',
    rating: 5,
    comment:
      'العيادة نظيفة جداً والمواعيد دقيقة بلا انتظار. بدأت التقويم الشفاف مع د. سارة وخلال 4 أشهر لاحظت فرقاً كبيراً ومريحاً.',
  },
  {
    id: 'rev-3',
    name: 'أحمد الزهراني',
    treatment: 'علاج العصب وتنظيف الجير',
    date: 'منذ 3 أسابيع',
    rating: 5,
    comment:
      'كنت أعاني من خوف شديد من عيادات الأسنان، لكن تعامل الفريق والتخدير اللطيف غيّر نظرتي تماماً. أنصح بها وبشدة.',
  },
];

export const INSURANCE_PARTNERS = [
  'بوبا العربية',
  'التعاونية للتأمين',
  'ميدغلف',
  'الراجحي تكافل',
  'تأمين ملاذ',
  'تابي وتمارا (تقسيط 0%)',
];

export const FAQS: FaqItem[] = [
  {
    question: 'هل تتوفر خدمة التقسيط بدون فوائد لعلاجات التجميل والتقويم والزراعة؟',
    answer:
      'نعم، نوفر خطط تقسيط ميسرة بدون فوائد عبر تابي وتمارا على 4 دفعات شهرية، كما تتوفر خطط تقسيط مرنة حتى 12 شهراً للزراعة والتقويم.',
  },
  {
    question: 'هل تقبل العيادة شركات التأمين الطبي؟',
    answer:
      'نقبل أغلب شركات التأمين الطبي المعتمدة في المملكة مثل بوبا، التعاونية، ميدغلف، والراجحي تكافل للعلاجات الأساسية والوقائية وعلاج العصب والخلع.',
  },
  {
    question: 'هل إجراءات الزراعة وعلاج العصب مؤلمة؟',
    answer:
      'نستخدم تقنيات التخدير الموضعي الإلكتروني اللطيف قبل أي إجراء، مع إمكانية التهدئة بالغاز الضاحك لمن يعانون من قلق عيادات الأسنان لضمان راحة تامة.',
  },
  {
    question: 'هل يمكنني حجز موعد طارئ في نفس اليوم لألم الأسنان المفاجئ؟',
    answer:
      'بالتأكيد، نخصص أوقاتاً يومية لحالات الطوارئ (ألم العصب الحاد، كسر الأسنان، أو التورم) ليتم استقبالك وتخفيف الألم في نفس اليوم.',
  },
];
