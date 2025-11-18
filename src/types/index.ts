
export interface Department {
  id: number;
  name: string;
  code: string;
  head: string;
  building: string;
  budget: number;
}

export interface Staff {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  hire_date: string;
}

export interface Student {
  id: number;
  name: string;
  email: string;
  department: string;
  program: string;
  year: number;
  gpa: number;
}

export interface Hostel {
  id: number;
  name: string;
  capacity: number;
  occupied: number;
  warden: string;
  type: string;
}

export interface Library {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  copies: number;
  available: number;
}

export interface Result {
  id: number;
  student_id: number;
  course_code: string;
  course_name: string;
  grade: string;
  credits: number;
  semester: string;
}

export interface Program {
  id: number;
  name: string;
  degree: string;
  department: string;
  duration: number;
  credits_required: number;
}

export interface Placement {
  id: number;
  student_id: number;
  company: string;
  position: string;
  package: number;
  date: string;
}

export interface Scholarship {
  id: number;
  name: string;
  amount: number;
  eligibility: string;
  deadline: string;
  funded_by: string;
}

export interface Enrollment {
  id: number;
  student_id: number;
  course_code: string;
  semester: string;
  year: number;
  status: string;
}

export type ModuleType =
  |'home' 
  | 'explore'
  | 'departments'
  | 'staff'
  | 'students'
  | 'hostels'
  | 'library'
  | 'results'
  | 'programs'
  | 'placement'
  | 'scholarships'
  | 'enrollment';
  
