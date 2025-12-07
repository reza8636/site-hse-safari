import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  HardHat, 
  Building2, 
  BarChart3,
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'داشبورد مدیریتی', icon: LayoutDashboard },
    { id: 'departments', label: 'مدیریت واحد و مشاغل', icon: Building2 },
    { id: 'courses', label: 'بانک آموزش‌ها', icon: BookOpen },
    { id: 'personnel', label: 'مدیریت کارکنان', icon: Users },
    { id: 'tbm', label: 'مدیریت TBM', icon: HardHat },
    { id: 'analytics', label: 'آمار و گزارشات', icon: BarChart3 },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed right-0 top-0 flex flex-col shadow-xl z-50">
      <div className="p-6 border-b border-slate-700 flex flex-col items-center">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-3">
          <HardHat size={32} />
        </div>
        <h1 className="text-lg font-bold text-center">پتروشیمی متانول کاوه</h1>
        <p className="text-xs text-slate-400 mt-1">ماتریس آموزش ایمنی (HSE)</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>خروج به صفحه اصلی</span>
        </button>
      </div>
    </div>
  );
};
