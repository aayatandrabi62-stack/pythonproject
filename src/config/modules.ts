import { ModuleType } from '../types';

export interface ModuleConfig {
  id: ModuleType;
  label: string;
  fields: { key: string; label: string; type: string }[];
}

export const modules: ModuleConfig[] = [
  {
    id: 'departments',
    label: 'Departments',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'code', label: 'Code', type: 'text' },
      { key: 'head', label: 'Head', type: 'text' },
      { key: 'building', label: 'Building', type: 'text' },
      { key: 'budget', label: 'Budget', type: 'number' },
    ],
  },
  {
    id: 'staff',
    label: 'Staff',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'department', label: 'Department', type: 'text' },
      { key: 'position', label: 'Position', type: 'text' },
      { key: 'salary', label: 'Salary', type: 'number' },
      { key: 'hire_date', label: 'Hire Date', type: 'date' },
    ],
  },
  {
    id: 'students',
    label: 'Students',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'department', label: 'Department', type: 'text' },
      { key: 'program', label: 'Program', type: 'text' },
      { key: 'year', label: 'Year', type: 'number' },
      { key: 'gpa', label: 'GPA', type: 'number' },
    ],
  },
  {
    id: 'hostels',
    label: 'Hostels',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'capacity', label: 'Capacity', type: 'number' },
      { key: 'occupied', label: 'Occupied', type: 'number' },
      { key: 'warden', label: 'Warden', type: 'text' },
      { key: 'type', label: 'Type', type: 'text' },
    ],
  },
  {
    id: 'library',
    label: 'Library',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'author', label: 'Author', type: 'text' },
      { key: 'isbn', label: 'ISBN', type: 'text' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'copies', label: 'Copies', type: 'number' },
      { key: 'available', label: 'Available', type: 'number' },
    ],
  },
  {
    id: 'results',
    label: 'Results',
    fields: [
      { key: 'student_id', label: 'Student ID', type: 'number' },
      { key: 'course_code', label: 'Course Code', type: 'text' },
      { key: 'course_name', label: 'Course Name', type: 'text' },
      { key: 'grade', label: 'Grade', type: 'text' },
      { key: 'credits', label: 'Credits', type: 'number' },
      { key: 'semester', label: 'Semester', type: 'text' },
    ],
  },
  {
    id: 'programs',
    label: 'Programs',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'degree', label: 'Degree', type: 'text' },
      { key: 'department', label: 'Department', type: 'text' },
      { key: 'duration', label: 'Duration (Years)', type: 'number' },
      { key: 'credits_required', label: 'Credits Required', type: 'number' },
    ],
  },
  {
    id: 'placement',
    label: 'Placement',
    fields: [
      { key: 'student_id', label: 'Student ID', type: 'number' },
      { key: 'company', label: 'Company', type: 'text' },
      { key: 'position', label: 'Position', type: 'text' },
      { key: 'package', label: 'Package', type: 'number' },
      { key: 'date', label: 'Date', type: 'date' },
    ],
  },
  {
    id: 'scholarships',
    label: 'Scholarships',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'amount', label: 'Amount', type: 'number' },
      { key: 'eligibility', label: 'Eligibility', type: 'text' },
      { key: 'deadline', label: 'Deadline', type: 'date' },
      { key: 'funded_by', label: 'Funded By', type: 'text' },
    ],
  },
  {
    id: 'enrollment',
    label: 'Enrollment',
    fields: [
      { key: 'student_id', label: 'Student ID', type: 'number' },
      { key: 'course_code', label: 'Course Code', type: 'text' },
      { key: 'semester', label: 'Semester', type: 'text' },
      { key: 'year', label: 'Year', type: 'number' },
      { key: 'status', label: 'Status', type: 'text' },
    ],
  },
];
