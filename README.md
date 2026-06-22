# 🚀 POFM Portal - Port Operations & Freight Management System

A production-ready customs declaration management system built with Node.js, Express, React, and PostgreSQL.

## ✨ Features

✅ **Company Management** - Manage port operators and freight companies
✅ **Portal User Management** - Create and manage customs declaration users
✅ **Declaration Management** - Create, submit, and track customs declarations
✅ **Report Generation** - Generate customized reports and analytics
✅ **Email Notifications** - Automated email notifications for key events
✅ **JWT Authentication** - Secure token-based authentication
✅ **Role-Based Access** - Admin, Broker, and User roles
✅ **PostgreSQL Database** - Robust data persistence
✅ **RESTful API** - Complete REST API for integrations
✅ **Production Ready** - Designed for enterprise deployment

## 🛠️ Tech Stack

**Backend:**
- Node.js 18+
- Express.js
- PostgreSQL 13+
- JWT Authentication
- Nodemailer

**Frontend:**
- React 18+
- React Router
- Axios
- CSS3

**Deployment:**
- Docker
- Railway.app
- GitHub

## 📋 Prerequisites

- Node.js 18.x or higher
- PostgreSQL 13 or higher
- Git
- GitHub account (for deployment)

## 🚀 Quick Start

### Development Setup

1. **Clone Repository**
```bash
git clone https://github.com/YOUR-USERNAME/pofm-portal.git
cd pofm-portal
```

2. **Install Dependencies**
```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

3. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Setup Database**
```bash
# Create database and run migrations
psql -U postgres -c "CREATE DATABASE pofm_portal;"
psql -U postgres -d pofm_portal -f backend/database/schema.sql
psql -U postgres -d pofm_portal -f backend/database/seed.sql
```

5. **Start Development Servers**

Backend:
```bash
cd backend
npm start
# API running on http://localhost:5000
```

Frontend (in new terminal):
```bash
cd frontend
npm start
# App running on http://localhost:3000
```

## 📦 Deployment

### Deploy to Railway.app

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial POFM Portal"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/pofm-portal.git
git push -u origin main
```

2. **Deploy on Railway**
- Go to https://railway.app
- Sign up with GitHub
- Create new project
- Select your pofm-portal repository
- Configure environment variables
- Add PostgreSQL database
- Click Deploy!

3. **Access Your Portal**
```
https://pofm-portal-YOUR-ID.up.railway.app
Admin: admin@pofm.local / Admin@123456
Broker: broker@tatasteel.com / Broker@123456
User: user@tatasteel.com / User@123456
```

## 📝 Environment Variables

**Database:**
- `DB_HOST` - PostgreSQL host
- `DB_PORT` - PostgreSQL port (default: 5432)
- `DB_USER` - PostgreSQL user
- `DB_PASSWORD` - PostgreSQL password
- `DB_NAME` - Database name

**API:**
- `API_PORT` - API server port (default: 5000)
- `API_SECRET` - JWT secret (min 32 characters)
- `NODE_ENV` - Environment (development/production)

**Email:**
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP port
- `SMTP_USER` - SMTP username
- `SMTP_PASSWORD` - SMTP password
- `SMTP_FROM` - From email address

See `.env.example` for all options.

## 🔐 Default Credentials

**Admin Portal:**
- Email: admin@pofm.local
- Password: Admin@123456

**Broker Portal:**
- Email: broker@tatasteel.com
- Password: Broker@123456
- Company: TATA Steel

**Portal User:**
- Email: user@tatasteel.com
- Password: User@123456
- Username: tatasteel_user

⚠️ **Change these credentials in production!**

## 📊 Database Schema

**Tables:**
- `companies` - Port operators and freight companies
- `users` - System users with roles
- `declarations` - Customs declarations
- `documents` - Uploaded declaration documents
- `report_templates` - Report generation templates
- `audit_logs` - System audit trail

See `backend/database/schema.sql` for full schema.

## 🔌 API Endpoints

**Health Check:**
- `GET /health` - Check API status

**Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

**Companies:**
- `GET /api/companies` - List all companies
- `POST /api/companies` - Create company
- `GET /api/companies/:id` - Get company
- `PUT /api/companies/:id` - Update company

**Users:**
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user

**Declarations:**
- `GET /api/declarations` - List declarations
- `POST /api/declarations` - Create declaration
- `GET /api/declarations/:id` - Get declaration
- `PUT /api/declarations/:id` - Update declaration

See complete API documentation in `/api-docs`

## 🧪 Testing

```bash
# Run API health check
curl http://localhost:5000/health

# Check API documentation
curl http://localhost:5000/api-docs
```

## 📚 Documentation

- `README.md` - This file
- `RAILWAY_DEPLOYMENT_COMPLETE_GUIDE.md` - Detailed deployment guide
- `COMPLETE_SOURCE_CODE_PACKAGE.md` - Source code structure
- `POFM_FSD_With_Wireframes.pdf` - Full specifications and wireframes

## 🤝 Support

For issues, questions, or contributions:
1. Check documentation files
2. Review Railway.app docs: https://docs.railway.app
3. Check application logs: `npm run logs`

## 📄 License

MIT License - See LICENSE file for details

## 👥 Author

POFM Development Team

---

**Version:** 1.0.0  
**Last Updated:** June 2024  
**Status:** Production Ready ✅

🚀 **Ready to deploy? Start with Railway.app in 10 minutes!**
