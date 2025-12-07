export enum CourseType {
  GENERAL = 'عمومی',
  SPECIALIZED = 'تخصصی',
}

export enum ShiftType {
  A = 'A',
  B = 'B',
  C = 'C',
  DAY = 'روزکار',
}

export enum TrainingFrequency {
  THREE_MONTHS = '۳ ماه',
  SIX_MONTHS = '۶ ماه',
  ONE_YEAR = '۱ سال',
  TWO_YEARS = '۲ سال',
}

export interface Course {
  id: string;
  title: string;
  type: CourseType;
  durationHours: number;
  resources?: string;
  standards?: string;
  syllabus?: string[];
}

export interface RoleRequirement {
  courseId: string;
  frequency: TrainingFrequency;
}

export interface Role {
  id: string;
  title: string;
  requiredCourses: RoleRequirement[]; // Changed from string[] to object array
}

export interface Department {
  id: string;
  name: string;
  roles: Role[];
}

export interface PassedCourse {
  courseId: string;
  date: string;
  instructor: string;
}

export interface Employee {
  id: string;
  name: string;
  personnelCode: string;
  departmentId: string;
  roleId: string;
  passedCourses: PassedCourse[];
}

export interface TBM {
  id: string;
  date: string;
  shift: ShiftType;
  supervisor: string;
  attendees: string[]; // Employee IDs
  topics: string[];
  notes?: string;
}

export const TBM_TOPICS = [
  'تجهیزات حفاظت فردی (PPE)',
  'خطرات محیط کار',
  'واکنش در شرایط اضطراری',
  'اطفاء حریق',
  'کار در ارتفاع',
  'مجوز کار (Permit to Work)',
  'ایمنی برق',
  'لیفتینگ و باربرداری',
  'کار در فضای بسته',
  'مواد شیمیایی و MSDS',
];