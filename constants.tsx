import type { SiteForSale, Testimonial, FaqItem, InvestmentOpportunity, DashboardProject, DashboardUser, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'الرئيسية', href: '#/' },
  { name: 'انضم كمستقل', href: '#/join-us' },
  { name: 'استثمر معنا', href: '#/invest' },
  { name: 'الأسعار', href: '#/pricing' },
  { name: 'أداة التحليل', href: '#/sitelens' },
];

export const SITES_FOR_SALE: SiteForSale[] = [
  {
    id: 1,
    name: 'متجر إلكتروني للأزياء',
    imageUrl: 'https://picsum.photos/seed/fashion/600/400',
    price: 15000,
    monthlyIncome: 1200,
    visitors: 5000,
  },
  {
    id: 2,
    name: 'مدونة تقنية متخصصة',
    imageUrl: 'https://picsum.photos/seed/tech/600/400',
    price: 8000,
    monthlyIncome: 600,
    visitors: 12000,
  },
  {
    id: 3,
    name: 'موقع SaaS لإدارة المهام',
    imageUrl: 'https://picsum.photos/seed/saas/600/400',
    price: 45000,
    monthlyIncome: 3500,
    visitors: 2500,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'أحمد',
    service: 'شراء متجر جاهز',
    rating: 5,
    quote: 'اشتريت متجرًا من الوكالة بـ 20 ألف وحققت أول 100 ألف خلال سنة!',
  },
  {
    id: 2,
    name: 'سارة',
    service: 'تطوير موقع',
    quote: 'الفريق محترف جدًا، طوّروا لي موقعي ورفعوا أرباحي 300% خلال 6 أشهر.',
    rating: 5,
  },
  {
    id: 3,
    name: 'خالد',
    service: 'مستثمر',
    quote: 'استثماري مع الوكالة كان الأفضل، عائد 35% في أول سنة!',
    rating: 5,
  },
];

export const HOME_FAQS: FaqItem[] = [
    { question: 'كيف أضمن جودة الموقع؟', answer: 'نقوم بتقييم شامل لكل موقع تقنيًا وتجاريًا قبل عرضه للبيع أو الشراء، ونقدم تقريرًا مفصلاً بذلك.' },
    { question: 'كم تستغرق عملية التطوير؟', answer: 'تعتمد على حجم المشروع، ولكن المشاريع الصغيرة تستغرق من 2-4 أسابيع، بينما الكبيرة قد تصل إلى عدة أشهر.' },
    { question: 'ما هي رسوم الوكالة؟', answer: 'رسومنا شفافة وتعتمد على نوع الخدمة، وهي عبارة عن نسبة من قيمة الصفقات أو رسوم ثابتة لخدمات التطوير.' },
    { question: 'هل تقدمون ضمانًا؟', answer: 'نعم، نقدم ضمانًا على أعمال التطوير لمدة 3 أشهر، ونتأكد من سلامة المواقع المباعة.' },
    { question: 'كيف أدفع؟', answer: 'نقبل التحويلات البنكية والبطاقات الائتمانية والدفع عبر المنصات الإلكترونية المعتمدة.' },
    { question: 'هل يمكنني استرداد أموالي؟', answer: 'سياسة الاسترداد تعتمد على نوع الخدمة وشروط العقد المبرم بين الطرفين.' },
];

export const INVESTOR_FAQS: FaqItem[] = [
    { question: 'كيف أضمن عائدي؟', answer: 'نختار المشاريع بعناية فائقة بناءً على دراسات جدوى دقيقة. العائد ليس مضمونًا 100% ولكنه مبني على توقعات واقعية. نقدم عقودًا رسمية وتقارير شهرية شفافة.' },
    { question: 'هل يمكنني سحب استثماري مبكرًا؟', answer: 'يعتمد على نوع الاستثمار. بعض الفرص تتيح التخارج المبكر بشروط معينة، بينما تتطلب أخرى الالتزام بالمدة المحددة لضمان أفضل عائد.' },
    { question: 'كم مرة أستلم التقارير؟', answer: 'تستلم تقارير شهرية مفصلة عن أداء استثمارك، مع إمكانية طلب تقارير إضافية حسب الحاجة.' },
    { question: 'هل هناك رسوم إضافية؟', answer: 'جميع الرسوم تكون واضحة في مذكرة الاستثمار. نتقاضى نسبة من الأرباح المحققة ولا توجد رسوم خفية.' },
    { question: 'ما هي المخاطر المتوقعة؟', answer: 'كأي استثمار، توجد مخاطر مثل تغيرات السوق أو التحديات التقنية. نعمل على تقليل هذه المخاطر عبر فريقنا الخبير وصندوق الطوارئ.' },
    { question: 'كيف تختارون المشاريع؟', answer: 'لدينا عملية تقييم صارمة تشمل التحليل التقني، تحليل السوق، وتقييم العائد المحتمل قبل طرح أي فرصة استثمارية.' },
];

export const PRICING_FAQS: FaqItem[] = [
    { question: 'هل الأسعار قابلة للتفاوض؟', answer: 'أسعار الباقات ثابتة، ولكن للمشاريع المخصصة يمكننا تقديم عرض أسعار مرن يناسب ميزانيتك ومتطلباتك.' },
    { question: 'هل يوجد خصم للمشاريع الكبيرة؟', answer: 'نعم، نقدم خصومات خاصة للمشاريع الكبيرة والعقود طويلة الأجل. تواصل معنا لمناقشة التفاصيل.' },
    { question: 'ما هي وسائل الدفع المقبولة؟', answer: 'نقبل التحويلات البنكية، البطاقات الائتمانية (فيزا، ماستركارد)، وباي بال.' },
    { question: 'هل يوجد ضمان على الخدمات؟', answer: 'بالتأكيد. نقدم ضمانًا على جميع خدمات التطوير لمدة تتراوح من 3 إلى 12 شهرًا حسب الباقة المختارة.' },
    { question: 'كيف أحصل على فاتورة رسمية؟', answer: 'يتم إصدار فاتورة رسمية إلكترونية لكل عملية دفع وتُرسل إلى بريدك الإلكتروني المسجل.' },
    { question: 'ما هي سياسة الاسترجاع؟', answer: 'يمكن استرجاع المبلغ المدفوع خلال 7 أيام من بدء المشروع في حال لم نقم بالبدء في أي أعمال تطوير فعلية.' },
];


export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
    { id: 1, name: 'شراء وتطوير متجر إلكتروني متخصص', amountRequired: 25000, expectedReturn: '35%', investmentPeriod: '12 شهرًا', status: 'جديد' },
    { id: 2, name: 'تمويل مشروع تطوير منصة SaaS لعميل', amountRequired: 50000, expectedReturn: '25%', investmentPeriod: '18 شهرًا', status: 'قيد التنفيذ' },
    { id: 3, name: 'الاستحواذ على مدونة تقنية وتنميتها', amountRequired: 15000, expectedReturn: '40%', investmentPeriod: '9 أشهر', status: 'جديد' },
];

export const MOCK_DASHBOARD_PROJECTS: DashboardProject[] = [
    { id: 'P001', name: 'إعادة تصميم متجر "الأناقة العصرية"', serviceType: 'تطوير موقع', status: 'قيد التنفيذ', date: '2024-07-15', amount: 8500 },
    { id: 'P002', name: 'شراء موقع "وصفات الشيف"', serviceType: 'شراء موقع', status: 'مكتمل', date: '2024-06-20', amount: 12000 },
    { id: 'P003', name: 'تحسين أداء مدونة "رحلاتي"', serviceType: 'تحسين SEO', status: 'قيد المراجعة', date: '2024-07-25', amount: 3000 },
    { id: 'P004', name: 'إدارة متجر "هدايا الفن"', serviceType: 'إدارة شهرية', status: 'مكتمل', date: '2024-05-30', amount: 1500 },
];

export const MOCK_USERS: {[key: string]: DashboardUser} = {
    client: { name: 'عبدالله العميل', type: 'client', email: 'client@webshift.hub', avatarUrl: 'https://i.pravatar.cc/150?u=client' },
    freelancer: { name: 'فاطمة المستقلة', type: 'freelancer', email: 'freelancer@webshift.hub', avatarUrl: 'https://i.pravatar.cc/150?u=freelancer' },
    investor: { name: 'محمد المستثمر', type: 'investor', email: 'investor@webshift.hub', avatarUrl: 'https://i.pravatar.cc/150?u=investor' },
};