import React, { useState } from 'react';
import { Employee, Department, Course, PassedCourse, Role } from '../types';
import { User, Plus, Search, FileSpreadsheet, X, Trash2, Edit, Award } from 'lucide-react';

interface Props {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  departments: Department[];
  courses: Course[];
}

export const PersonnelManagement: React.FC<Props> = ({ employees, setEmployees, departments, courses }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({});

  // Passed Course Form State
  const [newPassedCourse, setNewPassedCourse] = useState<Partial<PassedCourse>>({});

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.personnelCode || !newEmployee.departmentId) return;
    const emp: Employee = {
      id: Date.now().toString(),
      name: newEmployee.name,
      personnelCode: newEmployee.personnelCode,
      departmentId: newEmployee.departmentId,
      roleId: newEmployee.roleId || '',
      passedCourses: []
    };
    setEmployees([...employees, emp]);
    setShowAddModal(false);
    setNewEmployee({});
  };

  const handleAddPassedCourse = () => {
    if (!selectedEmployee || !newPassedCourse.courseId || !newPassedCourse.date) return;
    
    const updatedEmployees = employees.map(emp => {
      if (emp.id === selectedEmployee.id) {
        return {
          ...emp,
          passedCourses: [...emp.passedCourses, newPassedCourse as PassedCourse]
        };
      }
      return emp;
    });

    setEmployees(updatedEmployees);
    // Update local selected state to reflect changes immediately
    const updatedEmp = updatedEmployees.find(e => e.id === selectedEmployee.id);
    if (updatedEmp) setSelectedEmployee(updatedEmp);
    
    setNewPassedCourse({});
  };

  const handleDeletePassedCourse = (idx: number) => {
      if (!selectedEmployee) return;
      const updatedEmployees = employees.map(emp => {
        if (emp.id === selectedEmployee.id) {
            const newPassed = [...emp.passedCourses];
            newPassed.splice(idx, 1);
            return { ...emp, passedCourses: newPassed };
        }
        return emp;
      });
      setEmployees(updatedEmployees);
      const updatedEmp = updatedEmployees.find(e => e.id === selectedEmployee.id);
      if (updatedEmp) setSelectedEmployee(updatedEmp);
  }

  const handleDeleteEmployee = (id: string) => {
      if (confirm('آیا از حذف این پرسنل اطمینان دارید؟')) {
          setEmployees(employees.filter(e => e.id !== id));
          if (selectedEmployee?.id === id) setSelectedEmployee(null);
      }
  }

  // Helper to find department name
  const getDeptName = (id: string) => departments.find(d => d.id === id)?.name || '-';
  const getRoleName = (deptId: string, roleId: string) => {
      const dept = departments.find(d => d.id === deptId);
      return dept?.roles.find(r => r.id === roleId)?.title || '-';
  }
  const getCourseName = (id: string) => courses.find(c => c.id === id)?.title || '-';

  const filteredEmployees = employees.filter(e => 
    e.name.includes(searchTerm) || e.personnelCode.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <User className="text-blue-600" />
          مدیریت کارکنان
        </h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute right-3 top-2.5 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="جستجو نام یا کد پرسنلی..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pr-10 pl-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-64"
            />
          </div>
          <button 
             onClick={() => setShowAddModal(true)}
             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={18} />
            افزودن پرسنل
          </button>
          <label className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2 cursor-pointer">
            <FileSpreadsheet size={18} />
            <span>وارد کردن اکسل</span>
            <input type="file" className="hidden" onChange={() => alert('فایل با موفقیت بارگذاری شد (شبیه‌سازی)')} />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Employee List */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b bg-slate-50 font-medium text-slate-700">لیست پرسنل</div>
          <div className="divide-y max-h-[600px] overflow-y-auto">
            {filteredEmployees.map(emp => (
              <div 
                key={emp.id} 
                onClick={() => setSelectedEmployee(emp)}
                className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors flex justify-between items-center group ${selectedEmployee?.id === emp.id ? 'bg-blue-50 border-r-4 border-blue-600' : ''}`}
              >
                <div>
                  <div className="font-bold text-slate-800">{emp.name}</div>
                  <div className="text-xs text-slate-500 mt-1">{emp.personnelCode} | {getDeptName(emp.departmentId)}</div>
                </div>
                <button 
                    onClick={(e) => { e.stopPropagation(); handleDeleteEmployee(emp.id); }}
                    className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Detail View */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[400px]">
          {selectedEmployee ? (
            <div className="animate-in fade-in">
              <div className="flex justify-between items-start mb-6 border-b pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">{selectedEmployee.name}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-slate-600">
                    <span className="bg-slate-100 px-2 py-1 rounded">کد: {selectedEmployee.personnelCode}</span>
                    <span className="bg-slate-100 px-2 py-1 rounded">واحد: {getDeptName(selectedEmployee.departmentId)}</span>
                    <span className="bg-slate-100 px-2 py-1 rounded">سمت: {getRoleName(selectedEmployee.departmentId, selectedEmployee.roleId)}</span>
                  </div>
                </div>
                <Award className="text-amber-500 w-12 h-12" />
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <Plus size={16} className="text-blue-600"/>
                    ثبت دوره گذرانده شده
                </h4>
                <div className="flex flex-wrap gap-3 items-end bg-slate-50 p-4 rounded-lg">
                   <div className="flex-1 min-w-[200px]">
                       <label className="text-xs text-slate-500 mb-1 block">نام دوره</label>
                       <select 
                         className="w-full border rounded p-2 text-sm"
                         value={newPassedCourse.courseId || ''}
                         onChange={e => setNewPassedCourse({...newPassedCourse, courseId: e.target.value})}
                       >
                           <option value="">انتخاب کنید...</option>
                           {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                       </select>
                   </div>
                   <div className="w-32">
                       <label className="text-xs text-slate-500 mb-1 block">تاریخ</label>
                       <input 
                        type="text" 
                        placeholder="1402/01/01"
                        className="w-full border rounded p-2 text-sm"
                        value={newPassedCourse.date || ''}
                        onChange={e => setNewPassedCourse({...newPassedCourse, date: e.target.value})}
                       />
                   </div>
                   <div className="flex-1 min-w-[150px]">
                       <label className="text-xs text-slate-500 mb-1 block">نام مدرس</label>
                       <input 
                        type="text" 
                        placeholder="نام مدرس..."
                        className="w-full border rounded p-2 text-sm"
                        value={newPassedCourse.instructor || ''}
                        onChange={e => setNewPassedCourse({...newPassedCourse, instructor: e.target.value})}
                       />
                   </div>
                   <button 
                     onClick={handleAddPassedCourse}
                     className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm h-[38px]"
                   >
                       افزودن
                   </button>
                </div>
              </div>

              <h4 className="font-bold text-slate-700 mb-3">سوابق آموزشی</h4>
              {selectedEmployee.passedCourses.length > 0 ? (
                  <div className="overflow-x-auto">
                      <table className="w-full text-sm text-right">
                          <thead className="bg-slate-100 text-slate-600">
                              <tr>
                                  <th className="p-3 rounded-r-lg">نام دوره</th>
                                  <th className="p-3">تاریخ برگزاری</th>
                                  <th className="p-3">مدرس</th>
                                  <th className="p-3 rounded-l-lg">عملیات</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y">
                              {selectedEmployee.passedCourses.map((pc, idx) => (
                                  <tr key={idx}>
                                      <td className="p-3 font-medium">{getCourseName(pc.courseId)}</td>
                                      <td className="p-3 text-slate-500">{pc.date}</td>
                                      <td className="p-3 text-slate-500">{pc.instructor}</td>
                                      <td className="p-3">
                                          <button onClick={() => handleDeletePassedCourse(idx)} className="text-red-500 hover:text-red-700">
                                              <X size={16} />
                                          </button>
                                      </td>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  </div>
              ) : (
                  <div className="text-center py-10 text-slate-400 bg-slate-50 rounded-lg border border-dashed">
                      هنوز هیچ دوره‌ای ثبت نشده است
                  </div>
              )}

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <User size={64} className="mb-4 opacity-20" />
              <p>لطفا یک پرسنل را از لیست انتخاب کنید</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold mb-4">افزودن پرسنل جدید</h3>
            <div className="space-y-4">
              <input
                placeholder="نام و نام خانوادگی"
                className="w-full border rounded-lg p-2"
                value={newEmployee.name || ''}
                onChange={e => setNewEmployee({...newEmployee, name: e.target.value})}
              />
              <input
                placeholder="کد پرسنلی"
                className="w-full border rounded-lg p-2"
                value={newEmployee.personnelCode || ''}
                onChange={e => setNewEmployee({...newEmployee, personnelCode: e.target.value})}
              />
              <select
                className="w-full border rounded-lg p-2"
                value={newEmployee.departmentId || ''}
                onChange={e => setNewEmployee({...newEmployee, departmentId: e.target.value})}
              >
                <option value="">انتخاب واحد سازمانی...</option>
                {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              
              {newEmployee.departmentId && (
                  <select
                    className="w-full border rounded-lg p-2"
                    value={newEmployee.roleId || ''}
                    onChange={e => setNewEmployee({...newEmployee, roleId: e.target.value})}
                  >
                    <option value="">انتخاب سمت شغلی...</option>
                    {departments.find(d => d.id === newEmployee.departmentId)?.roles.map(r => (
                        <option key={r.id} value={r.id}>{r.title}</option>
                    ))}
                  </select>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-slate-600">انصراف</button>
              <button onClick={handleAddEmployee} className="px-4 py-2 bg-blue-600 text-white rounded-lg">ثبت</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
