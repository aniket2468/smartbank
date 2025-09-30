#!/bin/bash

# SmartBank Development Startup Script
echo "🚀 Starting SmartBank Development Environment..."

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Check prerequisites
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17+"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+"
    exit 1
fi

# Check ports
if ! check_port 8080; then
    echo "💡 Backend port 8080 is in use. Please stop the service or change the port."
    exit 1
fi

if ! check_port 3000; then
    echo "💡 Frontend port 3000 is in use. React will suggest an alternative port."
fi

echo "✅ Prerequisites check passed"

# Start backend in background
echo "🔧 Starting backend..."
cd backend
./mvnw spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 10

# Check if backend is running
if ps -p $BACKEND_PID > /dev/null; then
    echo "✅ Backend started successfully on http://localhost:8080"
else
    echo "❌ Backend failed to start. Check backend.log for details."
    exit 1
fi

# Start frontend
echo "🎨 Starting frontend..."
cd ../frontend

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

echo "🌐 Starting frontend on http://localhost:3000"
npm start

# Cleanup function
cleanup() {
    echo "🛑 Stopping services..."
    kill $BACKEND_PID 2>/dev/null
    echo "✅ Services stopped"
}

# Set trap to cleanup on script exit
trap cleanup EXIT

# Keep script running
wait
