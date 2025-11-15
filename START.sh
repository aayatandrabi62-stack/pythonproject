#!/bin/bash

echo "==================================="
echo "University Database Management System"
echo "==================================="
echo ""

echo "Step 1: Installing backend dependencies..."
cd backend
pip install -r requirements.txt
echo ""

echo "Step 2: Starting Flask backend server..."
echo "Backend will run on http://localhost:5000"
python app.py &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"
echo ""

cd ..

echo "==================================="
echo "Setup Complete!"
echo "==================================="
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: Run 'npm run dev' in a separate terminal"
echo ""
echo "Press Ctrl+C to stop the backend server"
echo ""

wait $BACKEND_PID
