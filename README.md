# 💰 Finance Tracker Dashboard

A modern **React + Tailwind CSS** finance dashboard to track income, expenses, and insights with a clean UI and dark mode support.

---

## 🚀 Features

*  Overview with balance, income, expenses, and savings rate
*  Add, edit, delete transactions (Admin mode)
*  Search, filter, and sort transactions
*  Insights into spending patterns
*  Dark mode support
*  Responsive and fast UI

---

## 🧱 Tech Stack

* React (Vite)
* Tailwind CSS
* Context API + useReducer
* Recharts (for charts)

---

## 📂 Folder Structure

```bash
src/
├── components/   # Reusable UI (Navbar, Tabs, Cards, Charts, Modal, Form)
├── context/      # Global state management (AppContext)
├── data/         # Static/mock transaction data
├── pages/        # Overview, Transactions, Insights
├── utils/        # Helper functions (formatting)
├── App.jsx       # Root layout & routing logic
├── App.css
├── index.css
└── main.jsx      # Entry point
```

---

## ⚙️ Installation

```bash
git clone https://github.com/SUMrit25/Finance_Dashboard.git
cd Finance_Dashboard
npm install
npm run dev
```

---

## 🌍 Usage

* Navigate using tabs: **Overview / Transactions / Insights**
* Toggle **dark mode**
* Switch to **admin mode** to manage transactions

---

## 🚀 Build & Deployment

```bash
npm run build
```

Output will be generated in the `dist/` folder.

---

## 🧠 Key Concepts Used

* Centralized state management using Context API
* Reducer pattern for predictable updates
* Reusable component-based architecture
* Tailwind-based responsive design

---

## 👨‍💻 Author

**Sumrit Gaba**
