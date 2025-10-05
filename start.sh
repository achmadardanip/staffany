#!/bin/bash

# Start both backend and frontend for StaffAny application

echo "Starting StaffAny Workforce Management Application..."
echo ""

# Check if backend dependencies are installed
if [ ! -d "backend/node_modules" ]; then
  echo "Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

# Check if frontend dependencies are installed
if [ ! -d "frontend/node_modules" ]; then
  echo "Installing frontend dependencies..."
  cd frontend && npm install && cd ..
fi

# Start backend and frontend in parallel
echo ""
echo "Starting Backend (Port 3001) and Frontend (Port 5000)..."
echo ""

# Run backend in background
(cd backend && npm run dev) &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Run frontend in foreground
cd frontend && npm run dev

# If frontend exits, kill backend
kill $BACKEND_PID 2>/dev/null
