# University Database Management System - Backend

## Setup and Installation

1. Install Python dependencies:
```bash
cd backend
pip install -r requirements.txt
```

2. Run the Flask server:
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

All endpoints follow REST conventions:

- `GET /api/{module}` - Get all records
- `GET /api/{module}/{id}` - Get record by ID
- `POST /api/{module}` - Create new record
- `PUT /api/{module}/{id}` - Update record
- `DELETE /api/{module}/{id}` - Delete record

Available modules:
- departments
- staff
- students
- hostels
- library
- results
- programs
- placement
- scholarships
- enrollment

## Data Storage

All data is stored in CSV files in the `backend/data/` directory. The system uses pandas DataFrames to manage data operations.
