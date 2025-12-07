import React, { useState } from 'react';
import { Course, CourseType } from '../types';
import { generateSyllabus } from '../services/geminiService';
import { Plus, Trash2, Edit2, Sparkles, BookOpen, Save, X } from 'lucide-react';

interface Props {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
}

export const CourseManagement: React.FC<Props> = ({ courses, setCourses }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [currentCourse, setCurrentCourse] = useState<Partial<Course>>({
    type: CourseType.GENERAL,
    syllabus: []
  });

  const handleSave = () => {
    if (!currentCourse.title || !currentCourse.durationHours) return;

    if (currentCourse.id) {
      setCourses(courses.map(c => c.id === currentCourse.id ? currentCourse as Course : c));
    } else {
      setCourses([...courses, { ...currentCourse, id: Date.now().toString(), syllabus: currentCourse.syllabus || [] } as Course]);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این دوره اطمینان دارید؟')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const handleEdit = (course: Course) => {
    setCurrentCourse({ ...course });
    setIsEditing(true);
  };

  const resetForm = () => {
    setCurrentCourse({ type: CourseType.GENERAL, syllabus: [] });
    setIsEditing(false);
  };

  const handleAiSyllabus = async () => {
    if (!currentCourse.title) return alert('لطفا ابتدا نام دوره را وارد کنید');
    
    setLoadingAi(true);
    const suggested = await generateSyllabus(currentCourse.title, currentCourse.type || 'General');
    setCurrentCourse(prev => ({ ...prev, syllabus: suggested }));
    setLoadingAi(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <BookOpen className="text-blue-600" />
          مدیریت آموزش‌ها
        </h2>
        <button
          onClick={() => setIsEditing(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-md transition-colors"
        >
          <Plus size={18} />
          افزودن دوره جدید
        </button>
      </div>

      {isEditing && (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 animate-in fade-in slide-in-from-top-4">
          <h3 className="text-lg font-bold mb-4 border-b pb-2">
            {currentCourse.id ? 'ویرایش دوره' : 'تعریف دوره جدید'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">عنوان دوره</label>
              <input
                type="text"
                value={currentCourse.title || ''}
                onChange={e => setCurrentCourse({ ...currentCourse, title: e.target.value })}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="مثال: ایمنی کار در ارتفاع"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">نوع دوره</label>
              <select
                value={currentCourse.type}
                onChange={e => setCurrentCourse({ ...currentCourse, type: e.target.value as CourseType })}
                className="w-full border rounded-lg p-2 outline-none"
              >
                <option value={CourseType.GENERAL}>{CourseType.GENERAL}</option>
                <option value={CourseType.SPECIALIZED}>{CourseType.SPECIALIZED}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">مدت زمان (ساعت)</label>
              <input
                type="number"
                value={currentCourse.durationHours || ''}
                onChange={e => setCurrentCourse({ ...currentCourse, durationHours: Number(e.target.value) })}
                className="w-full border rounded-lg p-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">استاندارد/مرجع</label>
              <input
                type="text"
                value={currentCourse.standards || ''}
                onChange={e => setCurrentCourse({ ...currentCourse, standards: e.target.value })}
                className="w-full border rounded-lg p-2 outline-none"
                placeholder="مثال: OSHA 1910"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">منابع آموزشی</label>
              <input
                type="text"
                value={currentCourse.resources || ''}
                onChange={e => setCurrentCourse({ ...currentCourse, resources: e.target.value })}
                className="w-full border rounded-lg p-2 outline-none"
                placeholder="لینک فایل، کتاب یا جزوه"
              />
            </div>
            
            <div className="md:col-span-2">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">سرفصل‌های پیشنهادی</label>
                <button
                  onClick={handleAiSyllabus}
                  disabled={loadingAi}
                  className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full flex items-center gap-1 hover:bg-purple-200 transition-colors"
                >
                  <Sparkles size={14} />
                  {loadingAi ? 'در حال تولید...' : 'پیشنهاد هوشمند سرفصل'}
                </button>
              </div>
              <textarea
                value={currentCourse.syllabus?.join('\n') || ''}
                onChange={e => setCurrentCourse({ ...currentCourse, syllabus: e.target.value.split('\n') })}
                className="w-full border rounded-lg p-2 outline-none h-32 font-mono text-sm"
                placeholder="هر سرفصل در یک خط..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={resetForm} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">انصراف</button>
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Save size={18} />
              ثبت دوره
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
            <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => handleEdit(course)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-full"><Edit2 size={16} /></button>
              <button onClick={() => handleDelete(course.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-full"><Trash2 size={16} /></button>
            </div>
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2 py-1 rounded text-xs font-medium ${course.type === CourseType.GENERAL ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {course.type}
              </span>
              <span className="text-sm text-slate-500">{course.durationHours} ساعت</span>
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">{course.title}</h3>
            {course.standards && (
              <p className="text-sm text-slate-500 mb-2 flex items-center gap-1">
                <span className="font-medium">استاندارد:</span> {course.standards}
              </p>
            )}
            <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400 mb-1">سرفصل‌ها:</p>
                <ul className="text-sm text-slate-600 list-disc list-inside max-h-24 overflow-y-auto">
                    {course.syllabus && course.syllabus.length > 0 ? (
                        course.syllabus.map((s, idx) => <li key={idx} className="truncate">{s}</li>)
                    ) : (
                        <li className="text-slate-400 italic">بدون سرفصل</li>
                    )}
                </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
