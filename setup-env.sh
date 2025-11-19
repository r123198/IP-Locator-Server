#!/bin/bash

# Setup script for IP Tracker backend with Docker MySQL

echo "🐳 IP Tracker Docker MySQL Setup"
echo "================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker is installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << 'EOF'
# Server Configuration
PORT=8001
NODE_ENV=development

# JWT Secret (change in production!)
JWT_SECRET=your-secret-key-change-in-production

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3307
DB_USER=iptracker_user
DB_PASSWORD=iptracker_pass
DB_NAME=iptracker_db
EOF
    echo "✅ Created .env file"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🐳 Starting MySQL container..."
docker-compose up -d

echo ""
echo "⏳ Waiting for MySQL to be ready..."
sleep 5

# Check if container is running
if ! docker-compose ps | grep -q "iptracker_mysql"; then
    echo "❌ MySQL container failed to start"
    echo "   Check logs with: docker-compose logs"
    exit 1
fi

echo "✅ MySQL container is running"
echo ""

# Install npm dependencies
echo "📦 Installing npm dependencies..."
npm install

echo ""
echo "🌱 Seeding database..."
npm run seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the server, run:"
echo "   npm start"
echo ""
echo "📊 To view MySQL logs:"
echo "   docker-compose logs -f mysql"
echo ""
echo "🛑 To stop MySQL:"
echo "   docker-compose down"
echo ""

