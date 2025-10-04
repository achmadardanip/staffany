#!/bin/bash

echo "=== StaffAny Workforce Management ==="
echo ""

# Install backend dependencies if needed
if [ ! -d "backend/node_modules" ]; then
  echo "Installing backend dependencies..."
  cd backend && npm install && cd ..
  echo ""
fi

# Install frontend dependencies if needed  
if [ ! -d "frontend/node_modules" ]; then
  echo "Installing frontend dependencies..."
  cd frontend && npm install && cd ..
  echo ""
fi

echo "Starting Backend (Port 3001) and Frontend (Port 5000)..."
echo ""

# Use concurrently from root node_modules to run both
npx concurrently \
  --names "BACKEND,FRONTEND" \
  --prefix-colors "cyan,magenta" \
  "cd backend && npm run dev" \
  "cd frontend && npm run dev"
