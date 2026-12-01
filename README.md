# Personal Expense Tracker

A React Native (Expo) mobile application built for **Mobile Application Development — Practical Tutorial 08 (Local Relational Storage with SQLite)** at the University of Kelaniya.

## Overview
This application demonstrates how to store and manage local relational data on a mobile device using `expo-sqlite` and `SQLiteProvider`. Users can add, view, search, filter, update, and delete daily expenses, while viewing real-time filtered totals computed using SQLite aggregate queries.

## Features Implemented
- **Local SQLite Database (`src/db/database.ts`):**
  - Database initialization (`initDatabase`) with `CREATE TABLE IF NOT EXISTS expenses` and `WAL` journal mode.
  - Parameterized SQL queries (`?` placeholders) to prevent SQL injection and handle special characters safely.
  - Full **CRUD** operations (`addExpense`, `getFilteredExpenses`, `updateExpense`, `deleteExpense`).
  - Real-time total calculation using `SUM(amount)` and dynamic `WHERE` filtering (`getFilteredTotal`).
  - Input validation for empty titles, invalid/non-positive amounts, and missing categories.
- **Database Context (`src/app/_layout.tsx`):**
  - Wrapped the app with `<SQLiteProvider>` so screens can access the database via `useSQLiteContext()`.
- **User Interface (`src/app/index.tsx`):**
  - Summary card displaying total spent (or selected category total).
  - Add / Edit Expense form with category chips (`Food`, `Transport`, `Bills`, `Other`) and form validation.
  - Live search bar by expense title and horizontal category filter bar (`All`, `Food`, `Transport`, `Bills`, `Other`).
  - Expense list with tap-to-edit highlighting and one-tap delete.

## Folder Structure
```text
├── src/
│   ├── app/
│   │   ├── _layout.tsx    # Wraps app with SQLiteProvider
│   │   └── index.tsx      # Main Expense Tracker UI & StyleSheet
│   └── db/
│       └── database.ts    # SQLite initialization & parameterized SQL queries
└── Output_Screens/        # Output screenshots of the application
```

## Output Screenshots
All application screenshots are saved inside the [`Output_Screens`](./Output_Screens) folder.