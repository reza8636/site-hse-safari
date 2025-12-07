import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardHome } from './components/DashboardHome';
import { OrgChart } from './components/OrgChart';
import { CourseManagement } from './components/CourseManagement';
import { PersonnelManagement } from './components/PersonnelManagement';
import { TbmManagement } from './components/TbmManagement';
import { LandingPage } from './components/LandingPage';
import { Department, Employee, Course, TBM, CourseType, ShiftType, TBM_TOPICS, TrainingFrequency } from './types';

// Dummy Initial Data
const INITIAL_COURSES: Course[] = [
  { id: '1', title: 'مبانی ایمنی صنعتی', type: CourseType.GENERAL, durationHours: 8, standards: 'OSHA 1910' },
  { id: '2', title: 'ایمنی کار در ارتفاع', type: CourseType.SPECIALIZED, durationHours: 16, standards: 'HSE-MS' },
  { id: '3', title: 'اطفاء حریق مقدماتی', type: CourseType.GENERAL, durationHours: 4 },
];

const INITIAL_DEPTS: Department[] = [
  { 
    id: '1', 
    name: 'بهره‌برداری', 
    roles: [
      { 
        id: 'r1', 
        title: 'سرپرست نوبتکاری', 
        requiredCourses: [
          { courseId: '1', frequency: TrainingFrequency.ONE_YEAR },
          { courseId: '2', frequency: TrainingFrequency.SIX_MONTHS },
          { courseId: '3', frequency: TrainingFrequency.TWO_YEARS }
        ] 
      },
      { 
        id: 'r2', 
        title: 'اپراتور سایت', 
        requiredCourses: [
          { courseId: '1', frequency: TrainingFrequency.ONE_YEAR },
          { courseId: '3', frequency: TrainingFrequency.ONE_YEAR }
        ] 
      }
    ] 
  },
  { 
    id: '2', 
    name: 'تعمیرات', 
    roles: [
        { 
          id: 'r3', 
          title: 'مکانیک', 
          requiredCourses: [
            { courseId: '1', frequency: TrainingFrequency.ONE_YEAR }
          ] 
        }
    ] 
  }
];

const INITIAL_EMPLOYEES: Employee[] = [
  { 
    id: 'e1', name: 'علی محمدی', personnelCode: '990123', departmentId: '1', roleId: 'r1', 
    passedCourses: [{ courseId: '1', date: '1402/05/10', instructor: 'مهندس رضایی' }] 
  },
  { 
    id: 'e2', name: 'رضا حسینی', personnelCode: '990124', departmentId: '1', roleId: 'r2', 
    passedCourses: [] 
  }
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // State Management
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPTS);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [tbms, setTbms] = useState<TBM[]>([]);
  // Manage TBM Topics as state
  const [tbmTopics, setTbmTopics] = useState<string[]>(TBM_TOPICS);

  if (!hasEntered) {
    return <LandingPage onEnter={() => setHasEntered(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome employees={employees} courses={courses} />;
      case 'departments':
        return <OrgChart departments={departments} setDepartments={setDepartments} courses={courses} />;
      case 'courses':
        return <CourseManagement courses={courses} setCourses={setCourses} />;
      case 'personnel':
        return <PersonnelManagement employees={employees} setEmployees={setEmployees} departments={departments} courses={courses} />;
      case 'tbm':
        return <TbmManagement 
          tbms={tbms} 
          setTbms={setTbms} 
          employees={employees} 
          availableTopics={tbmTopics}
          setAvailableTopics={setTbmTopics}
        />;
      case 'analytics':
        return <DashboardHome employees={employees} courses={courses} />; // Reuse dashboard for now, could be separate
      default:
        return <div>در حال توسعه...</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-right" dir="rtl">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => setHasEntered(false)} />
      
      <main className="flex-1 mr-64 p-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}