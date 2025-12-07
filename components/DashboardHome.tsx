import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Employee, Course, CourseType } from '../types';
import { Users, GraduationCap, Clock, AlertTriangle } from 'lucide-react';

interface Props {
  employees: Employee[];
  courses: Course[];
}

export const DashboardHome: React.FC<Props> = ({ employees, courses }) => {
  // Calculate Stats
  const totalEmployees = employees.length;
  const totalCourses = courses.length;
  
  // Calculate Man-Hours
  let generalManHours = 0;
  let specializedManHours = 0;

  employees.forEach(emp => {
    emp.passedCourses.forEach(pc => {
        const course = courses.find(c => c.id === pc.courseId);
        if (course) {
            if (course.type === CourseType.GENERAL) generalManHours += course.durationHours;
            if (course.type === CourseType.SPECIALIZED) specializedManHours += course.durationHours;
        }
    });
  });

  const chartData = [
    { name: 'عمومی', hours: generalManHours },
    { name: 'تخصصی', hours: specializedManHours },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm mb-1">تعداد پرسنل</p>
                <h3 className="text-3xl font-bold text-slate-800">{totalEmployees}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <Users size={24} />
            </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm mb-1">دوره‌های تعریف شده</p>
                <h3 className="text-3xl font-bold text-slate-800">{totalCourses}</h3>
            </div>
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                <GraduationCap size={24} />
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm mb-1">نفر-ساعت کل</p>
                <h3 className="text-3xl font-bold text-slate-800">{generalManHours + specializedManHours}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <Clock size={24} />
            </div>
        </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm mb-1">نیازمند آموزش فوری</p>
                <h3 className="text-3xl font-bold text-slate-800">5</h3> {/* Dummy logic for demo */}
            </div>
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                <AlertTriangle size={24} />
            </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2">مقایسه نفر-ساعت آموزشی</h3>
            <div className="h-[400px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', direction: 'rtl'}} />
                        <Bar dataKey="hours" fill="#3B82F6" barSize={80} radius={[4, 4, 0, 0]} name="ساعت" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};