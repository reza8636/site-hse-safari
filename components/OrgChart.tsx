import React, { useState } from 'react';
import { Department, Role, Course, CourseType, TrainingFrequency } from '../types';
import { Building2, Plus, Briefcase, Trash2, Settings, Clock, AlertCircle } from 'lucide-react';

interface Props {
  departments: Department[];
  setDepartments: React.Dispatch<React.SetStateAction<Department[]>>;
  courses: Course[];
}

export const OrgChart: React.FC<Props> = ({ departments, setDepartments, courses }) => {
  const [newDeptName, setNewDeptName] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);
  
  // Role State
  const [newRoleTitle, setNewRoleTitle] = useState('');

  // Course Assignment State
  const [selectedCourseToAdd, setSelectedCourseToAdd] = useState<string>('');

  const addDepartment = () => {
    if (!newDeptName) return;
    setDepartments([...departments, { id: Date.now().toString(), name: newDeptName, roles: [] }]);
    setNewDeptName('');
  };

  const deleteDepartment = (id: string) => {
      if(window.confirm('آیا از حذف این واحد سازمانی اطمینان دارید؟\nتوجه: تمام اطلاعات مربوط به مشاغل این واحد حذف خواهد شد و قابل بازگشت نیست.')) {
          setDepartments(prev => prev.filter(d => d.id !== id));
          if(selectedDeptId === id) setSelectedDeptId(null);
      }
  }

  const addRole = () => {
    if (!selectedDeptId || !newRoleTitle) return;
    const updatedDepts = departments.map(d => {
      if (d.id === selectedDeptId) {
        return {
          ...d,
          roles: [...d.roles, { id: Date.now().toString(), title: newRoleTitle, requiredCourses: [] }]
        };
      }
      return d;
    });
    setDepartments(updatedDepts);
    setNewRoleTitle('');
  };

  const addCourseToRole = (roleId: string) => {
    if (!selectedDeptId || !selectedCourseToAdd) return;
    
    const updatedDepts = departments.map(d => {
        if (d.id === selectedDeptId) {
            const updatedRoles = d.roles.map(r => {
                if (r.id === roleId) {
                    // Check if already exists
                    if (r.requiredCourses.some(rc => rc.courseId === selectedCourseToAdd)) return r;
                    return {
                        ...r,
                        requiredCourses: [
                            ...r.requiredCourses, 
                            { courseId: selectedCourseToAdd, frequency: TrainingFrequency.ONE_YEAR }
                        ]
                    };
                }
                return r;
            });
            return { ...d, roles: updatedRoles };
        }
        return d;
    });
    setDepartments(updatedDepts);
    setSelectedCourseToAdd('');
  };

  const updateCourseFrequency = (roleId: string, courseId: string, newFreq: TrainingFrequency) => {
      if (!selectedDeptId) return;
      const updatedDepts = departments.map(d => {
          if (d.id === selectedDeptId) {
              const updatedRoles = d.roles.map(r => {
                  if (r.id === roleId) {
                      return {
                          ...r,
                          requiredCourses: r.requiredCourses.map(rc => 
                              rc.courseId === courseId ? { ...rc, frequency: newFreq } : rc
                          )
                      };
                  }
                  return r;
              });
              return { ...d, roles: updatedRoles };
          }
          return d;
      });
      setDepartments(updatedDepts);
  };

  const removeCourseFromRole = (roleId: string, courseId: string) => {
      if (!selectedDeptId) return;
      if (!window.confirm('آیا از حذف این دوره از لیست الزامات اطمینان دارید؟')) return;

      const updatedDepts = departments.map(d => {
          if (d.id === selectedDeptId) {
              const updatedRoles = d.roles.map(r => {
                  if (r.id === roleId) {
                      return {
                          ...r,
                          requiredCourses: r.requiredCourses.filter(rc => rc.courseId !== courseId)
                      };
                  }
                  return r;
              });
              return { ...d, roles: updatedRoles };
          }
          return d;
      });
      setDepartments(updatedDepts);
  };

  const deleteRole = (roleId: string) => {
    if (!selectedDeptId) return;
    if (!window.confirm('آیا از حذف این سمت شغلی اطمینان دارید؟')) return;

    const updatedDepts = departments.map(d => {
        if (d.id === selectedDeptId) {
            return {
                ...d,
                roles: d.roles.filter(r => r.id !== roleId)
            };
        }
        return d;
    });
    setDepartments(updatedDepts);
  };

  const selectedDepartment = departments.find(d => d.id === selectedDeptId);

  // Helper to render the table of requirements
  const renderRequirementTable = (role: Role, type: CourseType, titleColor: string, bgColor: string) => {
    const roleCourses = role.requiredCourses
        .map(rc => ({ ...rc, course: courses.find(c => c.id === rc.courseId) }))
        .filter(item => item.course?.type === type);

    return (
        <div className={`mt-4 rounded-lg overflow-hidden border ${bgColor === 'bg-green-50' ? 'border-green-200' : 'border-amber-200'}`}>
            <div className={`px-4 py-2 flex justify-between items-center ${bgColor}`}>
                <h5 className={`text-sm font-bold ${titleColor} flex items-center gap-2`}>
                    {type === CourseType.GENERAL ? 'دوره‌های عمومی الزامی' : 'دوره‌های تخصصی الزامی'}
                    <span className="text-xs font-normal opacity-70">({roleCourses.length} مورد)</span>
                </h5>
            </div>
            
            {roleCourses.length > 0 ? (
                <div className="divide-y divide-slate-100 bg-white">
                    {roleCourses.map((item, idx) => (
                        <div key={idx} className="p-3 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex-1">
                                <div className="font-medium text-sm text-slate-800">{item.course?.title}</div>
                                <div className="text-xs text-slate-400 mt-1">مدت: {item.course?.durationHours} ساعت</div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded text-xs text-slate-600">
                                    <Clock size={12} />
                                    <span>تکرار:</span>
                                    <select 
                                        value={item.frequency}
                                        onChange={(e) => updateCourseFrequency(role.id, item.courseId, e.target.value as TrainingFrequency)}
                                        className="bg-transparent border-none outline-none font-bold text-blue-600 cursor-pointer pr-1"
                                    >
                                        {Object.values(TrainingFrequency).map(freq => (
                                            <option key={freq} value={freq}>{freq}</option>
                                        ))}
                                    </select>
                                </div>
                                <button 
                                    onClick={() => removeCourseFromRole(role.id, item.courseId)}
                                    className="text-slate-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors"
                                    title="حذف دوره"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="p-4 text-center text-xs text-slate-400 italic bg-white">
                    هیچ دوره‌ای در این بخش تعریف نشده است.
                </div>
            )}
        </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
      {/* Department List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-slate-50 rounded-t-xl">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <Building2 size={18} />
            واحدهای سازمانی
          </h3>
        </div>
        <div className="p-3 border-b">
            <div className="flex gap-2">
                <input 
                    className="flex-1 border rounded px-2 py-1 text-sm"
                    placeholder="نام واحد..."
                    value={newDeptName}
                    onChange={e => setNewDeptName(e.target.value)}
                />
                <button onClick={addDepartment} className="bg-blue-600 text-white p-1.5 rounded hover:bg-blue-700"><Plus size={18}/></button>
            </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {departments.map(dept => (
                <div 
                    key={dept.id}
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`p-3 rounded-lg cursor-pointer flex justify-between items-center transition-colors group ${selectedDeptId === dept.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50 border border-transparent'}`}
                >
                    <span className="font-medium text-slate-800">{dept.name}</span>
                    <button 
                        type="button"
                        onClick={(e) => { 
                            e.preventDefault();
                            e.stopPropagation(); 
                            deleteDepartment(dept.id); 
                        }} 
                        className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors opacity-100 z-10"
                        title="حذف واحد سازمانی"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            ))}
        </div>
      </div>

      {/* Roles & Matrix */}
      <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
          {selectedDepartment ? (
              <>
                <div className="p-4 border-b bg-slate-50 rounded-t-xl">
                    <h3 className="font-bold text-slate-800">مشاغل واحد: {selectedDepartment.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">سمت‌های شغلی را تعریف کرده و نیازهای آموزشی هر کدام را مشخص کنید.</p>
                </div>
                
                <div className="p-4 border-b">
                     <div className="flex gap-2 max-w-md">
                        <input 
                            className="flex-1 border rounded px-3 py-2 text-sm"
                            placeholder="عنوان سمت شغلی جدید..."
                            value={newRoleTitle}
                            onChange={e => setNewRoleTitle(e.target.value)}
                        />
                        <button onClick={addRole} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm">افزودن سمت</button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {selectedDepartment.roles.length === 0 && <p className="text-center text-slate-400 mt-10">هیچ سمتی برای این واحد تعریف نشده است.</p>}
                    
                    {selectedDepartment.roles.map(role => (
                        <div key={role.id} className="border rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4 border-b pb-3">
                                <div className="flex items-center gap-2">
                                    <Briefcase className="text-slate-500" size={18} />
                                    <h4 className="font-bold text-lg text-black">{role.title}</h4>
                                </div>
                                <button onClick={() => deleteRole(role.id)} className="text-red-400 hover:text-red-600 text-xs flex items-center gap-1">
                                    <Trash2 size={14} /> حذف سمت
                                </button>
                            </div>
                            
                            {/* Add Course Section */}
                            <div className="flex gap-2 mb-4 bg-slate-50 p-2 rounded border border-dashed border-slate-300">
                                <select 
                                    className="flex-1 text-sm border rounded px-2 py-1 outline-none bg-white text-black"
                                    value={selectedCourseToAdd}
                                    onChange={e => setSelectedCourseToAdd(e.target.value)}
                                >
                                    <option value="">انتخاب دوره جهت افزودن...</option>
                                    {courses
                                        .filter(c => !role.requiredCourses.some(rc => rc.courseId === c.id))
                                        .map(c => (
                                            <option key={c.id} value={c.id}>{c.title} ({c.type})</option>
                                        ))
                                    }
                                </select>
                                <button 
                                    onClick={() => addCourseToRole(role.id)}
                                    disabled={!selectedCourseToAdd}
                                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>

                            {/* Tables */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                {renderRequirementTable(role, CourseType.GENERAL, 'text-green-800', 'bg-green-50')}
                                {renderRequirementTable(role, CourseType.SPECIALIZED, 'text-amber-800', 'bg-amber-50')}
                            </div>
                        </div>
                    ))}
                </div>
              </>
          ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <Building2 size={64} className="mb-4 opacity-20" />
                  <p>لطفا یک واحد سازمانی را انتخاب کنید</p>
              </div>
          )}
      </div>
    </div>
  );
};