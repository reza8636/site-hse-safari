import React from 'react';
import { HardHat, ArrowRight } from 'lucide-react';

interface Props {
  onEnter: () => void;
}

export const LandingPage: React.FC<Props> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-12 rounded-3xl shadow-2xl max-w-2xl w-full text-center relative z-10">
        <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-500/50">
          <HardHat size={48} className="text-white" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          پتروشیمی متانول کاوه
        </h1>
        <p className="text-xl text-blue-200 mb-8 font-light">
          سامانه جامع ماتریس آموزش ایمنی و بهداشت (HSE)
        </p>
        
        <div className="space-y-4 mb-8 text-slate-300 text-sm">
          <p>مدیریت دوره‌های عمومی و تخصصی • سوابق آموزشی پرسنل • برگزاری TBM</p>
        </div>

        <button 
          onClick={onEnter}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1"
        >
          ورود به داشبورد
          <ArrowRight className="mr-2 group-hover:mr-4 transition-all" />
        </button>
      </div>
    </div>
  );
};
