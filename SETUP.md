# University Database Management System - Setup Guide

## System Overview

A full-featured University Database Management System with:
- Python + Flask + pandas backend
- React + TypeScript frontend
- CSV-based data storage
- 10 modules: Departments, Staff, Students, Hostels, Library, Results, Programs, Placement, Scholarships, Enrollment

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Start the Flask server:
```bash
python app.py
```

Backend will run on `http://localhost:5000`

## Frontend Setup

1. From the project root, install Node dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Usage

1. Start both backend and frontend servers
2. Open your browser to the frontend URL
3. Use the sidebar to navigate between modules
4. Click "Add New" to create records
5. Use Edit/Delete buttons in the table to modify data
6. All changes are saved to CSV files automatically

## Project Structure

```
project/
├── backend/
│   ├── data/              # CSV data files
│   ├── models/            # DataManager and schemas
│   ├── routes/            # API endpoints
│   └── app.py             # Flask application
├── src/
│   ├── components/        # React components
│   ├── config/            # Module configurations
│   ├── services/          # API service
│   └── types/             # TypeScript types
```
