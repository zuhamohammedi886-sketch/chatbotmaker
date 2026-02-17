# Deployment & Running Guide

## 🚀 Running Locally

### Prerequisites
1. **Node.js & npm** - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - **Local MongoDB**: [Download MongoDB Community](https://www.mongodb.com/try/download/community)
   - **MongoDB Atlas**: [Free cloud database](https://www.mongodb.com/cloud/atlas)

### Local Setup (Windows)

#### Option 1: With Local MongoDB
```bash
# 1. Start MongoDB (open new terminal)
mongod

# 2. Install dependencies
npm install

# 3. Start the server (new terminal)
npm start

# 4. Open in browser
http://localhost:3001
```

#### Option 2: With MongoDB Atlas
```bash
# 1. Get your MongoDB Atlas connection string from: https://www.mongodb.com/cloud/atlas
# 2. Update .env file
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/angle

# 3. Install and start
npm install
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

---

## 📦 Deployment Options

### 1. **Heroku** (Free alternative: Railway, Render)
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add MongoDB Atlas addon or set MONGODB_URI
heroku config:set MONGODB_URI=mongodb+srv://...

# Deploy
git push heroku main
```

### 2. **Railway** (Recommended - Easy)
1. Go to https://railway.app
2. Connect GitHub repo
3. Add MongoDB service (they provide it free)
4. Deploy with one click

### 3. **Render** 
1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub
4. Set environment variables
5. Deploy

### 4. **Vercel** (Frontend only)
```bash
# For static frontend only
vercel --prod
```
Backend must be deployed separately to Heroku/Railway/Render

### 5. **AWS/DigitalOcean**
1. Create server instance
2. Install Node.js & MongoDB
3. Clone repo & `npm install`
4. Run with PM2:
```bash
npm install -g pm2
pm2 start server.js --name "angle"
pm2 startup
pm2 save
```

### 6. **Docker** (Production-ready)
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
```

Deploy to Docker Hub, AWS, or any container service.

---

## ✅ Testing the Backend

### Check if server is running
```bash
curl http://localhost:3001
```

### Test API endpoints
```bash
# Register user
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"123456"}'

# Login
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"123456"}'
```

---

## 📋 Troubleshooting

| Issue | Solution |
|-------|----------|
| `Error: connect ECONNREFUSED` | Start MongoDB: `mongod` |
| `Port 3001 already in use` | Kill process: `lsof -ti:3001 \| xargs kill -9` or use `PORT=3002 npm start` |
| `Module not found` | Run `npm install` |
| `CORS error` | Already configured - should work |

---

## 🔗 API Endpoints

| Method | Endpoint | Body |
|--------|----------|------|
| POST | `/api/users/register` | `{name, email, password}` |
| POST | `/api/users/login` | `{email, password}` |
| GET | `/api/users/:userId/chatbots` | - |
| POST | `/api/chatbots` | `{userId, name, greeting, color}` |
| GET | `/api/chatbots/:chatbotId` | - |
| PUT | `/api/chatbots/:chatbotId` | `{name, greeting, color}` |
| DELETE | `/api/chatbots/:chatbotId` | - |

---

## 🎯 Quick Start Command

**Windows (Fastest):**
1. Install [MongoDB Community](https://www.mongodb.com/try/download/community)
2. Run: `mongod` in one terminal
3. Run: `npm start` in another terminal
4. Open: `http://localhost:3001`

