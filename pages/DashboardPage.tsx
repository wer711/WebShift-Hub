
import React, { useState } from 'react';
import { MOCK_DASHBOARD_PROJECTS, MOCK_USERS } from '../constants';
import type { DashboardProject, DashboardUser } from '../types';

type UserType = 'client' | 'freelancer' | 'investor';
type ViewType = 'dashboard' | 'projects' | 'reports' | 'wallet' | 'settings';

const Logo = () => (
  <a href="#/" className="flex items-center space-x-2 rtl:space-x-reverse p-4 border-b border-gray-700">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
    <span className="text-2xl font-bold text-white">WebShift Hub</span>
  </a>
);

const UserProfile: React.FC<{ user: DashboardUser }> = ({ user }) => (
    <div className="p-4 border-b border-gray-700">
        <div className="flex items-center">
            <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full object-cover mr-4" />
            <div>
                <p className="font-bold text-white">{user.name}</p>
                <p className="text-sm text-gray-400 capitalize">{user.type}</p>
            </div>
        </div>
    </div>
);


const Sidebar: React.FC<{ user: DashboardUser; currentView: ViewType; setView: (view: ViewType) => void }> = ({ user, currentView, setView }) => {
    const commonLinks = [
        { id: 'dashboard', name: 'لوحة التحكم', icon: '📊' },
        { id: 'projects', name: 'مشاريعي', icon: '📁' },
        { id: 'reports', name: 'التقارير', icon: '📄' },
        { id: 'settings', name: 'الإعدادات', icon: '⚙️' },
    ];

    const userSpecificLink = 
        user.type === 'investor' ? { id: 'wallet', name: 'المحفظة', icon: '💰' } :
        user.type === 'freelancer' ? { id: 'wallet', name: 'الأرباح', icon: '💸' } :
        { id: 'wallet', name: 'الفواتير', icon: '🧾' };

    const navLinks = [...commonLinks.slice(0, 3), userSpecificLink, ...commonLinks.slice(3)];

    return (
        <aside className="w-64 bg-gray-800 text-white flex flex-col min-h-screen">
            <Logo />
            <UserProfile user={user} />
            <nav className="flex-grow p-4 space-y-2">
                {navLinks.map(link => (
                    <button
                        key={link.id}
                        onClick={() => setView(link.id as ViewType)}
                        className={`w-full flex items-center p-3 rounded-lg text-right transition-colors ${currentView === link.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                    >
                        <span className="text-xl ml-3">{link.icon}</span>
                        <span>{link.name}</span>
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-700">
                <a href="#/" className="w-full flex items-center p-3 rounded-lg text-right hover:bg-gray-700">
                     <span className="text-xl ml-3">🚪</span>
                    <span>تسجيل الخروج</span>
                </a>
            </div>
        </aside>
    );
};


const DashboardContent: React.FC<{ user: DashboardUser; currentView: ViewType }> = ({ user, currentView }) => {
    
    const WelcomeHeader = () => (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h1 className="text-3xl font-bold text-gray-800">مرحباً بعودتك، {user.name.split(' ')[0]}!</h1>
            <p className="text-gray-600 mt-1">هنا ملخص لنشاطك الأخير.</p>
        </div>
    );
    
    const ClientDashboard = () => (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">المشاريع النشطة</h3><p className="text-3xl font-bold text-blue-600">3</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">المشاريع المكتملة</h3><p className="text-3xl font-bold text-green-600">5</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">المبلغ المستحق</h3><p className="text-3xl font-bold text-red-600">1,500 ريال</p></div>
            </div>
             <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700">+ أضف مشروعًا جديدًا</button>
        </>
    );

    const FreelancerDashboard = () => (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">الأرباح الشهرية</h3><p className="text-3xl font-bold text-green-600">4,200 ريال</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">تقييمك العام</h3><p className="text-3xl font-bold text-yellow-500">4.8 ★</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">فرص عمل متاحة</h3><p className="text-3xl font-bold text-blue-600">2</p></div>
            </div>
             <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700">تصفح المشاريع الجديدة</button>
        </>
    );

     const InvestorDashboard = () => (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">إجمالي الاستثمارات</h3><p className="text-3xl font-bold text-blue-600">75,000 ريال</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">العائد الشهري</h3><p className="text-3xl font-bold text-green-600">2,100 ريال</p></div>
                <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-500">فرص جديدة</h3><p className="text-3xl font-bold text-yellow-500">3</p></div>
            </div>
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700">استكشف فرصًا جديدة</button>
        </>
    );

    const renderDashboardView = () => (
        <div>
            <WelcomeHeader />
            {user.type === 'client' && <ClientDashboard />}
            {user.type === 'freelancer' && <FreelancerDashboard />}
            {user.type === 'investor' && <InvestorDashboard />}
        </div>
    );
    
    const ProjectsView = () => {
         const getStatusClass = (status: DashboardProject['status']) => {
            switch (status) {
                case 'قيد التنفيذ': return 'bg-yellow-100 text-yellow-800';
                case 'مكتمل': return 'bg-green-100 text-green-800';
                case 'قيد المراجعة': return 'bg-blue-100 text-blue-800';
                case 'ملغي': return 'bg-red-100 text-red-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        };
        return (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">مشاريعي</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3">اسم المشروع</th>
                                <th className="p-3">نوع الخدمة</th>
                                <th className="p-3">الحالة</th>
                                <th className="p-3">التاريخ</th>
                                <th className="p-3">المبلغ</th>
                                <th className="p-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_DASHBOARD_PROJECTS.map(p => (
                                <tr key={p.id} className="border-b">
                                    <td className="p-3 font-semibold">{p.name}</td>
                                    <td className="p-3 text-gray-600">{p.serviceType}</td>
                                    <td className="p-3"><span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusClass(p.status)}`}>{p.status}</span></td>
                                    <td className="p-3 text-gray-600">{p.date}</td>
                                    <td className="p-3 font-semibold">{p.amount.toLocaleString()} ريال</td>
                                    <td className="p-3"><button className="text-blue-600 hover:underline">عرض التفاصيل</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const renderView = () => {
        switch (currentView) {
            case 'dashboard': return renderDashboardView();
            case 'projects': return <ProjectsView />;
            case 'reports': return <div className="bg-white p-6 rounded-lg shadow-md"><h2 className="text-2xl font-bold">التقارير - قيد الإنشاء</h2></div>;
            case 'wallet': return <div className="bg-white p-6 rounded-lg shadow-md"><h2 className="text-2xl font-bold">{userSpecificLink.name} - قيد الإنشاء</h2></div>;
            case 'settings': return <div className="bg-white p-6 rounded-lg shadow-md"><h2 className="text-2xl font-bold">الإعدادات - قيد الإنشاء</h2></div>;
            default: return <div>عرض غير معروف</div>;
        }
    };
    
    const userSpecificLink = 
        user.type === 'investor' ? { id: 'wallet', name: 'المحفظة', icon: '💰' } :
        user.type === 'freelancer' ? { id: 'wallet', name: 'الأرباح', icon: '💸' } :
        { id: 'wallet', name: 'الفواتير', icon: '🧾' };

    return (
        <main className="flex-grow p-8 bg-gray-100">
            {renderView()}
        </main>
    );
};


const DashboardPage: React.FC = () => {
    const [userType, setUserType] = useState<UserType>('client');
    const [currentView, setCurrentView] = useState<ViewType>('dashboard');
    const currentUser = MOCK_USERS[userType];

    return (
        <div className="flex bg-gray-100">
             <div className="fixed top-0 right-0 p-2 bg-gray-200 z-50 rounded-bl-lg">
                <select value={userType} onChange={(e) => setUserType(e.target.value as UserType)} className="p-1 rounded-md">
                    <option value="client">Client</option>
                    <option value="freelancer">Freelancer</option>
                    <option value="investor">Investor</option>
                </select>
             </div>
            <Sidebar user={currentUser} currentView={currentView} setView={setCurrentView} />
            <DashboardContent user={currentUser} currentView={currentView} />
        </div>
    );
};

export default DashboardPage;
