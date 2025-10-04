#!/bin/bash

# Start the Hapi.js backend
cd backend && npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start the frontend (using react-scripts would require separate setup)
# For now, document this for manual testing
echo "Backend started on port 3001"
echo "Backend PID: $BACKEND_PID"
echo ""
echo "Note: Frontend setup requires react-scripts configuration"
echo "To test the migrated backend API:"
echo "  - Backend API is running at http://localhost:3001"
echo "  - API documentation at http://localhost:3001/documentation"
echo "  - Test endpoints like: curl http://localhost:3001/api/v1/shifts"

# Keep script running
wait $BACKEND_PID
