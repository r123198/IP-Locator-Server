# 🚀 IP Tracker Backend - MySQL with Docker

Backend API server for IP Geolocation Tracker with MySQL database running in Docker.

## 🐳 Quick Start

### Automated Setup (Recommended)
```bash
./setup-env.sh
npm start
```

### Manual Setup
```bash
# 1. Start MySQL container
docker-compose up -d

# 2. Create .env file
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Seed database
npm run seed

# 5. Start server
npm start
```

Server runs on: **http://localhost:8000**

## 📋 Requirements

- Node.js 18+
- Docker & Docker Compose
- npm or yarn

## 🐳 Docker MySQL

### Configuration
- **Image:** MySQL 8.0
- **Container:** iptracker_mysql
- **Port:** 3306
- **Database:** iptracker_db
- **User:** iptracker_user
- **Password:** iptracker_pass (change in production!)

### Commands
```bash
docker-compose up -d      # Start MySQL
docker-compose down       # Stop MySQL
docker-compose ps         # Check status
docker-compose logs -f    # View logs
```

## 🔧 Environment Variables

Create `.env` file:
```env
PORT=8000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
DB_HOST=localhost
DB_PORT=3306
DB_USER=iptracker_user
DB_PASSWORD=iptracker_pass
DB_NAME=iptracker_db
```

## 📡 API Endpoints

### Authentication
- `POST /api/login` - User login
  ```json
  {
    "email": "admin@example.com",
    "password": "password123"
  }
  ```

### Search History (Requires JWT)
- `GET /api/history` - Get user's search history
- `POST /api/history` - Save new search
- `DELETE /api/history/:id` - Delete single item
- `POST /api/history/delete-multiple` - Delete multiple items

## 👤 Demo Accounts

After seeding:
- admin@example.com / password123
- john@example.com / password123
- jane@example.com / password123

## 📁 Project Structure

```
server/
├── config/
│   └── database.js          # MySQL connection pool
├── middleware/
│   └── auth.js              # JWT verification
├── routes/
│   ├── auth.js              # Login endpoint
│   ├── history.js           # History CRUD
│   └── users.js             # User routes
├── seeders/
│   └── userSeeder.js        # Database seeder
├── docker-compose.yml       # Docker configuration
├── init.sql                 # Database schema
├── setup-env.sh             # Automated setup script
├── index.js                 # Express server
├── package.json
├── .env                     # Environment variables
└── Documentation/
    ├── DOCKER_SETUP.md      # Detailed Docker guide
    ├── MIGRATION_GUIDE.md   # SQLite→MySQL migration
    └── QUICK_START.md       # Quick reference
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Search History Table
```sql
CREATE TABLE search_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  ip_address VARCHAR(45) NOT NULL,
  country VARCHAR(100),
  region VARCHAR(100),
  city VARCHAR(100),
  loc VARCHAR(50),
  org VARCHAR(255),
  timezone VARCHAR(100),
  searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🔐 Security

- ✅ JWT authentication (24h expiration)
- ✅ bcrypt password hashing (10 rounds)
- ✅ SQL injection prevention (prepared statements)
- ✅ CORS enabled for frontend
- ✅ Connection pooling
- ✅ Environment variable configuration

## 🛠️ NPM Scripts

```bash
npm start              # Start server
npm run dev            # Start with nodemon (auto-reload)
npm run seed           # Seed database with demo users
```

## 💾 Database Operations

### Backup
```bash
docker exec iptracker_mysql mysqldump -u iptracker_user -piptracker_pass iptracker_db > backup.sql
```

### Restore
```bash
docker exec -i iptracker_mysql mysql -u iptracker_user -piptracker_pass iptracker_db < backup.sql
```

### Access MySQL CLI
```bash
docker exec -it iptracker_mysql mysql -u iptracker_user -piptracker_pass iptracker_db
```

## 🐛 Troubleshooting

### MySQL won't start
```bash
# Check logs
docker-compose logs mysql

# Check port
lsof -i :3306

# Reset everything
docker-compose down -v
docker-compose up -d
```

### Can't connect to database
```bash
# Verify MySQL is healthy
docker-compose ps

# Check environment variables
cat .env

# Wait for MySQL to be ready
docker-compose logs -f mysql
```

### Seeding fails
```bash
# Ensure MySQL is ready (wait 10 seconds after starting)
sleep 10

# Try again
npm run seed
```

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Quick reference guide
- **[DOCKER_SETUP.md](DOCKER_SETUP.md)** - Comprehensive Docker guide
- **[MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)** - SQLite to MySQL migration

## 🚀 Production Deployment

### Use Managed MySQL
- AWS RDS
- Google Cloud SQL
- Azure Database for MySQL
- DigitalOcean Managed Databases

### Update Environment
```env
NODE_ENV=production
JWT_SECRET=strong-production-secret
DB_HOST=your-production-mysql-host
DB_USER=your-production-user
DB_PASSWORD=strong-production-password
```

### Enable SSL
```javascript
const pool = mysql.createPool({
  ...config,
  ssl: {
    ca: fs.readFileSync('/path/to/ca.pem')
  }
});
```

## 🔄 Development Workflow

```bash
# Start MySQL
docker-compose up -d

# Start server with auto-reload
npm run dev

# Make changes...

# Stop MySQL when done
docker-compose down
```

## 📦 Dependencies

```json
{
  "express": "^5.1.0",
  "mysql2": "^3.6.5",
  "bcrypt": "^5.1.1",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

## ✅ Features

- ✅ MySQL 8.0 with Docker
- ✅ Connection pooling
- ✅ Async/await queries
- ✅ JWT authentication
- ✅ Password hashing
- ✅ CORS enabled
- ✅ Environment configuration
- ✅ Auto database initialization
- ✅ Easy backup/restore
- ✅ Production-ready

## 🆘 Support

**Common Issues:**
- Check Docker is running: `docker ps`
- Check MySQL logs: `docker-compose logs mysql`
- Verify `.env` matches `docker-compose.yml`
- Wait for MySQL to be ready (~10 seconds)

**Need Help?**
- Read [DOCKER_SETUP.md](DOCKER_SETUP.md) for detailed guide
- Read [QUICK_START.md](QUICK_START.md) for quick reference
- Check main [README.md](../README.md) for full app docs

---

**Ready to start?** Run `./setup-env.sh` and you're good to go! 🚀

