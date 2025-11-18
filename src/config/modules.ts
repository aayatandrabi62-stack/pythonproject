import { ModuleType } from '../types';

export interface ModuleConfig {
  id: ModuleType;
  label: string;
  fields: { key: string; label: string; type: string }[];
}

export const modules: ModuleConfig[] = [
  {
  id: 'home',
  label: 'Home',
  fields: [] // Home does not need form fields
},
{
  id: 'explore',
  label: 'Explore',
  fields: [] // No form fields for explore page
},

    {
    id: 'departments',
    label: 'Departments',
    fields: 
   [
    // Existing fields (keep them)
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'code', label: 'Code', type: 'text' },
    { key: 'head', label: 'Head', type: 'text' },
    { key: 'building', label: 'Building', type: 'text' },
    { key: 'budget', label: 'Budget', type: 'number' },

    // -------------------------------
    // NEW EXTENDED FIELDS (SAFE ADD)
    // -------------------------------

    { key: "accreditation", label: "Accreditation", type: "text" },
    { key: "established_year", label: "Established Year", type: "number" },
    { key: "total_capacity", label: "Total Capacity", type: "number" },
    { key: "contact_email", label: "Email", type: "email" },
    { key: "contact_phone", label: "Phone", type: "text" },

    // Enrollment over the years
    { key: "year_2025", label: "Enrolled 2025", type: "number" },
    { key: "year_2024", label: "Enrolled 2024", type: "number" },
    { key: "year_2023", label: "Enrolled 2023", type: "number" },
    { key: "year_2022", label: "Enrolled 2022", type: "number" },
    { key: "year_2021", label: "Enrolled 2021", type: "number" },

    // Demographics
    { key: "male", label: "Male Students", type: "number" },
    { key: "female", label: "Female Students", type: "number" },
    { key: "trans", label: "Trans Students", type: "number" },

    { key: "general", label: "General Category", type: "number" },
    { key: "ews", label: "EWS", type: "number" },
    { key: "sc", label: "SC", type: "number" },
    { key: "st", label: "ST", type: "number" },
    { key: "obc", label: "OBC", type: "number" },
    { key: "rba", label: "RBA", type: "number" },

    { key: "muslim_minority", label: "Muslim Minority", type: "number" },
    { key: "other_minority", label: "Other Minority", type: "number" },
    { key: "self_finance", label: "Self Finance", type: "number" },

    // Course data repeated per row
    { key: "course_name", label: "Course Name", type: "text" },
    { key: "course_code", label: "Course Code", type: "text" },
    { key: "duration_years", label: "Duration (Years)", type: "number" },
    { key: "eligibility", label: "Eligibility", type: "text" },
    { key: "course_accreditation", label: "Course Accreditation", type: "text" },
    { key: "intake_capacity", label: "Intake Capacity", type: "number" },
  ],
},
{
  id: 'staff',
  label: 'Staff',
  fields: [
    { key: 'name', label: 'Full Name', type: 'text' },
    { key: 'gender', label: 'Gender', type: 'text' },   // or "select" if you want
    { key: 'designation', label: 'Designation', type: 'text' },
    { key: 'department', label: 'Department', type: 'text' },
    { key: 'salary', label: 'Salary', type: 'number' },
    { key: 'contract_type', label: 'Contract Type', type: 'text' }, // Permanent / Contractual
    { key: 'hire_date', label: 'Hire Date', type: 'date' }
  ]
},

    



 {
  id: 'students',
  label: 'Students',
  fields: [
    { key: 'program', label: 'Program', type: 'text' },
    { key: 'year', label: 'Year', type: 'number' },
    { key: 'month', label: 'Month', type: 'text' },
    { key: 'category', label: 'Category', type: 'text' },

    { key: 'general_male', label: 'General (Male)', type: 'number' },
    { key: 'general_female', label: 'General (Female)', type: 'number' },
    { key: 'general_trans', label: 'General (Trans)', type: 'number' },

    { key: 'ews_male', label: 'EWS (Male)', type: 'number' },
    { key: 'ews_female', label: 'EWS (Female)', type: 'number' },
    { key: 'ews_trans', label: 'EWS (Trans)', type: 'number' },

    { key: 'sc_male', label: 'SC (Male)', type: 'number' },
    { key: 'sc_female', label: 'SC (Female)', type: 'number' },
    { key: 'sc_trans', label: 'SC (Trans)', type: 'number' },

    { key: 'st_male', label: 'ST (Male)', type: 'number' },
    { key: 'st_female', label: 'ST (Female)', type: 'number' },
    { key: 'st_trans', label: 'ST (Trans)', type: 'number' },

    { key: 'obc_male', label: 'OBC (Male)', type: 'number' },
    { key: 'obc_female', label: 'OBC (Female)', type: 'number' },
    { key: 'obc_trans', label: 'OBC (Trans)', type: 'number' },

    { key: 'total_male', label: 'Total (Male)', type: 'number' },
    { key: 'total_female', label: 'Total (Female)', type: 'number' },
    { key: 'total_trans', label: 'Total (Trans)', type: 'number' },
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
  label: 'Examination Results',
  fields: [
    { key: 'serial_no', label: 'Serial No', type: 'number' },
    { key: 'programme_name', label: 'Programme Name', type: 'text' },
    { key: 'year', label: 'Year', type: 'number' },

    { key: 'general_male', label: 'General (Male)', type: 'number' },
    { key: 'general_female', label: 'General (Female)', type: 'number' },
    { key: 'general_trans', label: 'General (Trans)', type: 'number' },

    { key: 'ews_male', label: 'EWS (Male)', type: 'number' },
    { key: 'ews_female', label: 'EWS (Female)', type: 'number' },
    { key: 'ews_trans', label: 'EWS (Trans)', type: 'number' },

    { key: 'sc_male', label: 'SC (Male)', type: 'number' },
    { key: 'sc_female', label: 'SC (Female)', type: 'number' },
    { key: 'sc_trans', label: 'SC (Trans)', type: 'number' },

    { key: 'st_male', label: 'ST (Male)', type: 'number' },
    { key: 'st_female', label: 'ST (Female)', type: 'number' },
    { key: 'st_trans', label: 'ST (Trans)', type: 'number' },

    { key: 'obc_male', label: 'OBC (Male)', type: 'number' },
    { key: 'obc_female', label: 'OBC (Female)', type: 'number' },
    { key: 'obc_trans', label: 'OBC (Trans)', type: 'number' },

    { key: 'total_male', label: 'Total (Male)', type: 'number' },
    { key: 'total_female', label: 'Total (Female)', type: 'number' },
    { key: 'total_trans', label: 'Total (Trans)', type: 'number' },
  ]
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
    { key: 'year', label: 'Year', type: 'number' },
    { key: 'has_placement_cell', label: 'Has Placement Cell', type: 'text' },
    { key: 'male_placed', label: 'Male Placed', type: 'number' },
    { key: 'female_placed', label: 'Female Placed', type: 'number' },
    { key: 'total_placed', label: 'Total Placed', type: 'number' },
    { key: 'median_salary', label: 'Median Salary', type: 'number'},
  ],
},

  
 {
  id: 'scholarships',
  label: 'Scholarships',
  fields: [
    { key: 'scheme', label: 'Scholarship Scheme', type: 'text' },
    { key: 'category', label: 'Category', type: 'text' },

    { key: 'general_male', label: 'General (Male)', type: 'number' },
    { key: 'general_female', label: 'General (Female)', type: 'number' },
    { key: 'general_trans', label: 'General (Trans)', type: 'number' },

    { key: 'ews_male', label: 'EWS (Male)', type: 'number' },
    { key: 'ews_female', label: 'EWS (Female)', type: 'number' },
    { key: 'ews_trans', label: 'EWS (Trans)', type: 'number' },

    { key: 'sc_male', label: 'SC (Male)', type: 'number' },
    { key: 'sc_female', label: 'SC (Female)', type: 'number' },
    { key: 'sc_trans', label: 'SC (Trans)', type: 'number' },

    { key: 'st_male', label: 'ST (Male)', type: 'number' },
    { key: 'st_female', label: 'ST (Female)', type: 'number' },
    { key: 'st_trans', label: 'ST (Trans)', type: 'number' },

    { key: 'obc_male', label: 'OBC (Male)', type: 'number' },
    { key: 'obc_female', label: 'OBC (Female)', type: 'number' },
    { key: 'obc_trans', label: 'OBC (Trans)', type: 'number' },

    { key: 'total_male', label: 'Total (Male)', type: 'number' },
    { key: 'total_female', label: 'Total (Female)', type: 'number' },
    { key: 'total_trans', label: 'Total (Trans)', type: 'number' },
  ],
},

{
  id: 'students',
  label: 'Student Enrolment',
  fields: [
    { key: 'serial_no', label: 'Serial No', type: 'number' },
    { key: 'programme_name', label: 'Programme Name', type: 'text' },
    { key: 'year', label: 'Year', type: 'number' },
    { key: 'month', label: 'Month', type: 'number' },
    { key: 'category', label: 'Category', type: 'text' },

    { key: 'general_male', label: 'General (Male)', type: 'number' },
    { key: 'general_female', label: 'General (Female)', type: 'number' },
    { key: 'general_trans', label: 'General (Trans)', type: 'number' },

    { key: 'ews_male', label: 'EWS (Male)', type: 'number' },
    { key: 'ews_female', label: 'EWS (Female)', type: 'number' },
    { key: 'ews_trans', label: 'EWS (Trans)', type: 'number' },

    { key: 'sc_male', label: 'SC (Male)', type: 'number' },
    { key: 'sc_female', label: 'SC (Female)', type: 'number' },
    { key: 'sc_trans', label: 'SC (Trans)', type: 'number' },

    { key: 'st_male', label: 'ST (Male)', type: 'number' },
    { key: 'st_female', label: 'ST (Female)', type: 'number' },
    { key: 'st_trans', label: 'ST (Trans)', type: 'number' },

    { key: 'obc_male', label: 'OBC (Male)', type: 'number' },
    { key: 'obc_female', label: 'OBC (Female)', type: 'number' },
    { key: 'obc_trans', label: 'OBC (Trans)', type: 'number' },

    { key: 'total_male', label: 'Total (Male)', type: 'number' },
    { key: 'total_female', label: 'Total (Female)', type: 'number' },
    { key: 'total_trans', label: 'Total (Trans)', type: 'number' },
  ]
},
{
  id: 'hostels',
  label: 'Hostels',
  fields: [
    { key: 'name', label: 'Hostel Name', type: 'text' },
    { key: 'year_of_establishment', label: 'Year of Establishment', type: 'number' },
    { key: 'students_residing', label: 'Students Residing', type: 'number' },
    { key: 'contact_email', label: 'Contact Email', type: 'email' },
    { key: 'contact_phone', label: 'Contact Phone', type: 'text' },
  ],
}


];
