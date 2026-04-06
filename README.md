#  Finance Dashboard

A modern financial dashboard built with **React + Tailwind CSS** that helps users track their income, expenses, and overall financial activity.

---

## Features

### Dashboard Overview

Total Balance, Income, and Expenses cards
Monthly Saving calculation
Balance Trend (Line Chart)
Spending Breakdown (Pie Chart)

### Transactions Management

View all transactions
Search and filter transactions
Add new transactions (Admin only)
Delete transactions (Admin only)

### Role-Based UI

**Admin**:

  Add transactions
  Delete transactions
**Viewer**:

  View-only access

###  Insights

Highest spending category
Total expenses summary
Basic financial observations

### Data Persistence

 Transactions saved using **localStorage**
*Role selection persists after refresh

---

##  Tech Stack

*  React.js
*  Tailwind CSS
*  Context API (State Management)
*  Chart Library (Recharts / Chart.js)
*  LocalStorage

---

##  Project Structure

```
src/
├── components/
├── pages/
├── context/
├── hooks/
├── utils/
├── data/
├── services/
```

---

## Installation & Setup

```bash
# Clone the repository
git 

# Navigate to project
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🧠 How It Works

* State is managed using **Context API**
* Transactions are stored in **localStorage**
* Role switching dynamically updates UI behavior
* Charts are generated based on transaction data

---

## 🎯 Key Highlights

* Clean and responsive UI
* Role-based access control (frontend simulation)
* Real-time updates on adding/deleting transactions
* Professional dashboard layout

---

## 📸 Screenshots

[!App Screeenshot](./public/Screenshot1.png)
[!App Screeenshot](./public/Screenshot2.png)
[!App Screeenshot](./public/Screenshot3.png)
[!App Screeenshot](./public/Screenshot4.png)

---

## Future Improvements

Edit transactions
Export data (CSV/JSON)
dark mode
Backend integration (API)
Authentication system

---
