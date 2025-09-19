import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Accordion } from './components/ui/Accordion';
import DashboardPage from './pages/DashboardPage';
import SiteLensPage from './pages/SiteLensPage';
import { SITES_FOR_SALE, TESTIMONIALS, HOME_FAQS, INVESTOR_FAQS, INVESTMENT_OPPORTUNITIES, PRICING_FAQS } from './constants';
import type { SiteForSale, Testimonial } from './types';

// Page Components

const HomePage: React.FC = () => {
    // Hero Section
    const HeroSection = () => (
        <section className="bg-white">
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">وكالتك الرقمية لشراء، بيع، وتطوير المواقع والمتاجر الإلكترونية</h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">نُقيّم، نُطوّر، نُسوق، ونُعيد بيع المواقع والمتاجر بأعلى قيمة ممكنة</p>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                    <a href="#/pricing" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition duration-300 w-full md:w-auto">أريد شراء أو تطوير موقع</a>
                    <a href="#/join-us" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-300 transition duration-300 w-full md:w-auto">أنا مستقل وأريد الانضمام</a>
                    <a href="#/invest" className="bg-green-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-600 transition duration-300 w-full md:w-auto">أنا مستثمر وأريد الفرص</a>
                </div>
            </div>
        </section>
    );
    
    // How It Works Section
    const HowItWorksSection = () => {
        const steps = [
            { title: "نكتشف", description: "نبحث عن مواقع جيدة للبيع أو الشراء.", icon: "🔍" },
            { title: "نُقيّم", description: "نحلل الموقع تقنيًا وتجاريًا.", icon: "📊" },
            { title: "نُطوّر", description: "نُحسّن ونُطوّر الموقع عبر فريقنا.", icon: "🚀" },
            { title: "نُعيد البيع", description: "نُسوق الموقع ونُعيد بيعه بسعر أعلى.", icon: "💰" }
        ];
        return (
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">كيف تعمل الوكالة؟</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {steps.map(step => (
                            <div key={step.title} className="bg-white p-8 rounded-lg shadow-lg">
                                <div className="text-5xl mb-4">{step.icon}</div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                                <p className="text-gray-600">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    // For Whom Section
    const ForWhomSection = () => {
        const cards = [
            { title: "العميل", description: "أريد موقعًا جاهزًا أو أُطوّر موقعي الحالي", color: "blue" },
            { title: "المستقل", description: "أريد العمل ضمن فريق متخصص في تطوير وبيع المواقع", color: "purple" },
            { title: "المستثمر", description: "أريد استثمار أموالي في مشاريع رقمية مربحة", color: "green" }
        ];
        return (
             <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">لمن هذه الوكالة؟</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                       {cards.map(card => (
                            <div key={card.title} className={`border-t-4 border-${card.color}-500 bg-white p-8 rounded-lg shadow-xl text-center`}>
                                <h3 className="text-2xl font-bold text-gray-800 mb-4">{card.title}</h3>
                                <p className="text-gray-600 text-lg">"{card.description}"</p>
                            </div>
                       ))}
                    </div>
                </div>
            </section>
        )
    };
    
    // Site Types Section
    const SiteTypesSection = () => {
      const types = ["المتاجر الإلكترونية (Shopify - WooCommerce)", "المواقع التعريفية (WordPress - Webflow)", "المواقع المتخصصة (SaaS - Marketplaces)", "المدونات والمجلات الإلكترونية"];
        return (
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">أنواع المواقع التي نعمل بها</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {types.map(type => (
                            <div key={type} className="bg-white p-6 rounded-lg shadow-md">
                                <p className="font-semibold text-gray-700">{type}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )
    }

    // For Sale Section
    const ForSaleSection = () => (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">آخر المواقع المتاحة للبيع</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SITES_FOR_SALE.map((site: SiteForSale) => (
                        <div key={site.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <img src={site.imageUrl} alt={site.name} className="w-full h-48 object-cover"/>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{site.name}</h3>
                                <div className="flex justify-between items-center text-gray-600 mb-4">
                                    <span>السعر: <span className="font-bold text-green-600">{site.price.toLocaleString()} ريال</span></span>
                                </div>
                                 <div className="text-sm text-gray-500 space-y-2 mb-4">
                                    <p>الدخل الشهري: ~{site.monthlyIncome.toLocaleString()} ريال</p>
                                    <p>الزوار شهريًا: ~{site.visitors.toLocaleString()}</p>
                                </div>
                                <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300 font-bold">اطلب التفاصيل</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

    // Testimonials Section
    const TestimonialsSection = () => (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">توصيات العملاء</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial: Testimonial) => (
                        <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-lg">
                            <p className="text-gray-600 mb-6">"{testimonial.quote}"</p>
                            <div className="flex items-center">
                                <div className="flex-grow">
                                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.service}</p>
                                </div>
                                <div className="flex text-yellow-400">
                                    {'★'.repeat(testimonial.rating)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
    
    // FAQ Section
    const FaqSection = () => (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">الأسئلة الشائعة</h2>
                <Accordion items={HOME_FAQS} />
            </div>
        </section>
    );

    return (
        <>
            <HeroSection />
            <HowItWorksSection />
            <ForWhomSection />
            <SiteTypesSection />
            <ForSaleSection />
            <TestimonialsSection />
            <FaqSection />
        </>
    );
};

const JoinUsPage: React.FC = () => {
    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-3">انضم لفريق وكالة WebShift Hub</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">نعمل سويًا على شراء، تطوير، وبيع المواقع والمتاجر الإلكترونية. ستحصل على فرص عمل مستمرة، دعم كامل، ونسبة من الأرباح.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">مسوّق/بائع (Sales & Acquisition Specialist)</h2>
                        <p className="font-semibold mb-2">وصف المهام:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                            <li>البحث عن مواقع جيدة للبيع أو الشراء.</li>
                            <li>التواصل مع أصحاب المواقع لاقتناص الفرص.</li>
                            <li>التفاوض على الأسعار وإغلاق الصفقات.</li>
                        </ul>
                        <p className="font-semibold mb-2">المهارات المطلوبة:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>خبرة في التفاوض ومعرفة بالسوق الرقمي.</li>
                            <li>مهارات تواصل عالية والقدرة على التحليل التجاري.</li>
                        </ul>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">مطوّر/مصمم/محلل (Developer/Designer)</h2>
                        <p className="font-semibold mb-2">وصف المهام:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                            <li>تحليل المواقع تقنيًا وتطويرها وتحسينها.</li>
                            <li>تصميم تجارب مستخدم احترافية (UX/UI).</li>
                            <li>تحسين الأداء والـ SEO.</li>
                        </ul>
                         <p className="font-semibold mb-2">المهارات المطلوبة:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>خبرة في WordPress/Shopify/Webflow و HTML/CSS/JS.</li>
                            <li>فهم عميق لـ UX/UI وتحليل البيانات.</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-blue-50 text-center p-8 rounded-lg mb-16">
                     <h2 className="text-3xl font-bold text-gray-800 mb-4">نظام العمل والأرباح</h2>
                     <p className="text-gray-700 max-w-2xl mx-auto">نعمل بنظام العقود المستقلة مع نسبة من أرباح كل مشروع. المسوق يحصل على 10-15% من قيمة الصفقة، والمطور على 20-30% من قيمة أعمال التطوير، مع مكافآت للأداء المتميز.</p>
                </div>
                
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg border border-gray-200">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">نموذج التقديم</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="الاسم الكامل" className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                            <input type="email" placeholder="البريد الإلكتروني" className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <input type="tel" placeholder="رقم الهاتف" className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                        <select className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white">
                            <option>اختر نوع العمل (مسوق/مطوّر)</option>
                            <option>مسوق/بائع</option>
                            <option>مطوّر/مصمم</option>
                        </select>
                        <input type="text" placeholder="رابط بورتفوليو أو سيرة ذاتية" className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                        <textarea placeholder="لماذا تريد الانضمام إلينا؟" rows={4} className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"></textarea>
                        <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors">إرسال الطلب</button>
                    </form>
                </div>

                <div className="mt-16 text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">ما بعد التقديم</h2>
                    <p className="text-gray-600">ستتم مراجعة طلبك خلال 5 أيام عمل. الخطوات التالية تشمل: مقابلة قصيرة ← اختبار عملي ← القبول النهائي.</p>
                </div>
            </div>
        </div>
    );
};

const InvestPage: React.FC = () => {
    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-3">استثمر في المشاريع الرقمية مع WebShift Hub</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">نحن لا نبيع لك موقعًا، نحن ندير استثمارك في مشاريع رقمية مربحة بشكل احترافي مع فريق عمل متكامل.</p>
                </div>

                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">أنواع الاستثمار المتاحة</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">شراء وتطوير المواقع</h3>
                            <p className="text-gray-600 mb-4">نشتري مواقع واعدة، نطورها، ثم نعيد بيعها أو نديرها لك.</p>
                            <p className="text-2xl font-bold text-green-600 mb-2">عائد متوقع 20-40%</p>
                            <p className="text-gray-500">الحد الأدنى: 10,000 ريال</p>
                        </div>
                         <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">تمويل مشاريع العملاء</h3>
                            <p className="text-gray-600 mb-4">تشارك في تمويل مشاريع تطوير كبيرة لعملاء وتحصل على نسبة من الأرباح.</p>
                            <p className="text-2xl font-bold text-green-600 mb-2">عائد متوقع 15-25%</p>
                            <p className="text-gray-500">الحد الأدنى: 5,000 ريال</p>
                        </div>
                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">الاستثمار في الوكالة</h3>
                            <p className="text-gray-600 mb-4">تشارك في توسعة الوكالة وتحصل على نسبة من أرباحها الشهرية.</p>
                            <p className="text-2xl font-bold text-green-600 mb-2">عائد متوقع 10-20%</p>
                            <p className="text-gray-500">الحد الأدنى: 50,000 ريال</p>
                        </div>
                    </div>
                </div>

                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">الفرص المتاحة حاليًا</h2>
                    <div className="space-y-4">
                        {INVESTMENT_OPPORTUNITIES.map(opp => (
                            <div key={opp.id} className="bg-white p-6 rounded-lg shadow-md border flex flex-col md:flex-row justify-between items-center gap-4">
                                <div>
                                    <h4 className="text-xl font-bold text-gray-800">{opp.name}</h4>
                                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600 mt-2">
                                        <span>المبلغ المطلوب: {opp.amountRequired.toLocaleString()} ريال</span>
                                        <span>العائد المتوقع: {opp.expectedReturn}</span>
                                        <span>المدة: {opp.investmentPeriod}</span>
                                        <span className={`font-semibold ${opp.status === 'جديد' ? 'text-blue-600' : 'text-yellow-600'}`}>{opp.status}</span>
                                    </div>
                                </div>
                                <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-colors flex-shrink-0">اطلب مذكرة الاستثمار</button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="max-w-4xl mx-auto mb-16">
                     <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">كيف نحمي استثمارك؟</h2>
                     <ul className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
                        {["عقود رسمية", "تقارير شهرية", "فريق محترف", "شفافية تامة", "صندوق للطوارئ", "تقييم دقيق"].map(item => (
                            <li key={item} className="bg-green-50 text-green-800 font-semibold p-4 rounded-lg">✓ {item}</li>
                        ))}
                     </ul>
                </div>
                
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">الأسئلة الشائعة للمستثمرين</h2>
                    <Accordion items={INVESTOR_FAQS} />
                </div>
            </div>
        </div>
    );
};

const PricingPage: React.FC = () => {
    const renderPlan = (title: string, price: string, features: string[], primary: boolean = false) => (
        <div className={`border rounded-lg p-8 text-center flex flex-col ${primary ? 'bg-blue-600 text-white border-blue-700' : 'bg-white'}`}>
            <h3 className={`text-2xl font-bold mb-4 ${primary ? '' : 'text-gray-800'}`}>{title}</h3>
            <p className={`text-4xl font-extrabold mb-6 ${primary ? '' : 'text-gray-900'}`}>{price}</p>
            <ul className={`space-y-3 text-right mb-8 flex-grow ${primary ? '' : 'text-gray-600'}`}>
                {features.map(f => <li key={f} className="flex items-start"><span className={`inline-block ml-2 mt-1 w-5 h-5 rounded-full ${primary ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-600'}`}>✓</span> {f}</li>)}
            </ul>
            <button className={`w-full py-3 rounded-full font-bold mt-auto ${primary ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>ابدأ الآن</button>
        </div>
    );

    return (
        <div className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-3">اختر الباقة التي تناسبك</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">حلول متكاملة لشراء، تطوير، وبيع المواقع بأسعار تنافسية.</p>
                </div>

                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">باقات تطوير المواقع</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {renderPlan("الباقة الأساسية", "3,000 ريال", ["تصميم موقع 5 صفحات", "استضافة مجانية سنة", "دعم فني 3 أشهر", "تصميم متجاوب", "نموذج تواصل"])}
                        {renderPlan("الباقة المتقدمة", "5,000 ريال", ["تصميم موقع 10 صفحات", "متجر إلكتروني بسيط", "SEO أساسي", "دعم فني 6 أشهر", "تحليلات جوجل", "تصميم مخصص"], true)}
                        {renderPlan("الباقة الاحترافية", "10,000 ريال", ["صفحات غير محدودة", "متجر إلكتروني متكامل", "SEO متقدم", "تسويق رقمي", "دعم فني سنة", "تقارير شهرية"])}
                    </div>
                </div>

                 <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">باقات شراء وبيع المواقع</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {renderPlan("خدمة التقييم", "500 ريال", ["تحليل كامل للموقع", "تقرير تقني وتجاري", "تقدير السعر العادل", "توصيات التحسين"])}
                        {renderPlan("خدمة الشراء", "2% من الصفقة", ["البحث عن مواقع مناسبة", "التفاوض مع البائع", "إنهاء عملية الشراء", "نقل الملكية"])}
                        {renderPlan("خدمة البيع", "3% من الصفقة", ["تجهيز الموقع للبيع", "تسويق الموقع للمشترين", "التفاوض وإنهاء البيع"])}
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">الأسئلة الشائعة حول الأسعار</h2>
                    <Accordion items={PRICING_FAQS} />
                </div>
            </div>
        </div>
    );
};


const NotFoundPage: React.FC = () => (
    <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
            <h1 className="text-6xl font-bold text-blue-600">404</h1>
            <p className="text-2xl mt-4 text-gray-800">الصفحة غير موجودة</p>
            <p className="text-gray-600 mt-2">عذرًا، لا يمكننا العثور على الصفحة التي تبحث عنها.</p>
            <a href="#/" className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors">
                العودة إلى الرئيسية
            </a>
        </div>
    </div>
);


// Main App Component
const App: React.FC = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout><HomePage /></Layout>} />
                <Route path="/join-us" element={<Layout><JoinUsPage /></Layout>} />
                <Route path="/invest" element={<Layout><InvestPage /></Layout>} />
                <Route path="/pricing" element={<Layout><PricingPage /></Layout>} />
                <Route path="/sitelens" element={<Layout><SiteLensPage /></Layout>} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </HashRouter>
    );
};

export default App;