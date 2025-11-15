MODULE_SCHEMAS = {
    'departments': ['id', 'name', 'code', 'head', 'building', 'budget'],
    'staff': ['id', 'name', 'email', 'department', 'position', 'salary', 'hire_date'],
    'students': ['id', 'name', 'email', 'department', 'program', 'year', 'gpa'],
    'hostels': ['id', 'name', 'capacity', 'occupied', 'warden', 'type'],
    'library': ['id', 'title', 'author', 'isbn', 'category', 'copies', 'available'],
    'results': ['id', 'student_id', 'course_code', 'course_name', 'grade', 'credits', 'semester'],
    'programs': ['id', 'name', 'degree', 'department', 'duration', 'credits_required'],
    'placement': ['id', 'student_id', 'company', 'position', 'package', 'date'],
    'scholarships': ['id', 'name', 'amount', 'eligibility', 'deadline', 'funded_by'],
    'enrollment': ['id', 'student_id', 'course_code', 'semester', 'year', 'status']
}
