# 🏪 Toko Cakrawala

A fullstack CRUD application for managing **barang**, **pembeli**, and **transaksi**.  
Built with **Node.js + Express (backend)** and **React + TypeScript + Vite (frontend)**.

---

## 🚀 Tech Stack

### 🔹 Backend
- Node.js + Express
- Sequelize ORM
- MySQL Database
- dotenv for environment variables
- CORS + Body Parser

### 🔹 Frontend
- React + TypeScript
- Vite
- Axios (API communication)
- Tailwind CSS
- Component-based modular architecture

---

## 📂 Project Structure

tokocakrawala/
├── backend/
│ ├── src/
│ │ ├── config/
│ │ ├── controllers/
│ │ ├── models/
│ │ ├── routes/
│ │ └── app.js
│ ├── server.js
│ ├── package.json
│ └── .env.example
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ ├── types/
│ │ ├── app.tsx
│ │ └── index.tsx
│ ├── vite.config.ts
│ ├── package.json
│ └── tsconfig.json
│
├── .gitignore
└── README.md


---

## ⚙️ Installation Guide

### 1️⃣ Clone Repository
```bash
git clone https://github.com/CakrawalaMegaNanda/tokocakrawala.git
cd tokocakrawala
2️⃣ Backend Setup
cd backend
npm install
npm run dev
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

📊 Features

CRUD for Barang, Pembeli, and Transaksi

Validation rules:

Nama barang disimpan dalam huruf kapital

Stok tidak boleh negatif

Jumlah pembelian tidak melebihi stok

Dashboard summary for total transactions

Clean modular code (MVC pattern)

Responsive UI with Tailwind

🧑‍💻 Developer

Cakrawala Mega Nanda
📍 Indonesia
🔗 GitHub
