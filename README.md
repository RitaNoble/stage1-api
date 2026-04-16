# Stage 1 DevOps API

## 📌 Overview
This is a simple API built with Node.js and Express as part of the HNG DevOps Stage 1 task.

## 🚀 How to Run Locally

```bash
git clone https://github.com/RitaNoble/stage1-api.git
cd stage1-api
npm install
node index.js
```

## 🔗 Endpoints

### GET /
```json
{ "message": "API is running" }
```

### GET /health
```json
{ "message": "healthy" }
```

### GET /me
```json
{
  "name": "Chinyere Rita Okonkwo",
  "email": "ritanoble098@gmail.com",
  "github": "https://github.com/RitaNoble"
}
```

## 🌍 Live URL
```
http://3.88.41.191
```

---

## ⚙️ Tech Stack
- Node.js
- Express
- Nginx (Reverse Proxy)
- PM2 (Process Manager)

---

## ✅ Features
- REST API endpoints
- Health check endpoint
- Reverse proxy with Nginx
- Process management with PM2
