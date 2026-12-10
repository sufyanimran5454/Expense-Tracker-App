# My Expense Tracker

A simple beginner-friendly Expense Tracker made with React and Vite.

## Features
- Add a new expense
- Edit an expense
- Delete an expense
- Search expenses by title
- Filter expenses by category
- View total expenses and number of expenses
- Save expenses in browser Local Storage
- Responsive design for mobile and desktop

## Technologies
- React
- Vite
- CSS Modules
- Local Storage

## How to run

1. Install Node.js.
2. Open this project folder in VS Code.
3. Open the terminal.
4. Run these commands:

```bash
npm install
npm run dev
```

5. Open the local link shown in your terminal. Usually it is `http://localhost:5173`.

## Folder Structure

```text
src/
├── components/
│   ├── Header/
│   ├── ExpenseForm/
│   ├── ExpenseCard/
│   ├── SearchBar/
│   └── Summary/
├── pages/
│   └── Home/
├── App.jsx
├── main.jsx
└── index.css
```

Expenses are saved in your browser using Local Storage. They are not uploaded to an online server.
