# MyShop — MERN Stack E-Commerce

## 🚀 Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB Compass installed and running locally

---

### 1. Start MongoDB
Open **MongoDB Compass** and connect to: `mongodb://localhost:27017`

---

### 2. Start Backend (Express + MongoDB)
```bash
cd server
npm install
npm start
```
Server runs at: http://localhost:5000

Seed products (run once in browser):
http://localhost:5000/api/products/seed

---

### 3. Start Frontend (React + Vite)
```bash
# In root E-Commerce folder
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

---

## 📁 Project Structure
```
E-Commerce/
├── server/                  # Node.js + Express backend
│   ├── models/              # Mongoose models (User, Product, Contact)
│   ├── routes/              # API routes (auth, products, contact)
│   ├── index.js             # Entry point
│   └── .env                 # MongoDB URI & JWT secret
└── src/                     # React frontend
    └── Components/
        ├── Common/          # Header, Footer
        ├── Home/            # Landing page
        ├── Shop/            # Product listing
        ├── Categories/      # Category browsing
        ├── Contact/         # Contact form → saves to MongoDB
        ├── Login/           # JWT login
        └── SignUp/          # JWT registration
```

## 🔗 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get all products |
| GET | /api/products/seed | Seed sample products |
| POST | /api/contact | Submit contact form |
| GET | /api/contact | Get all messages |
