# PersonalExpenceTracker

A React Native mobile application built with **Expo**, **TypeScript**, and **SQLite** for **Practical Tutorial 08 (Local Relational Storage with SQLite)** — Department of Statistics & Computer Science, University of Kelaniya.

## Overview

**PersonalExpenceTracker** allows users to record, view, search, filter, update, and delete daily expenses locally on their mobile device using a relational SQLite database.

## Key Features

- **SQLite Database Initialization (`SQLiteProvider`):**
  - Automatically creates the `expenses` table (`id`, `title`, `amount`, `category`, `date`) on app startup using `db.execAsync()`.
- **Full CRUD Operations (Parameterized Queries):**
  - **Create:** Add new expenses with title, amount, category (`Food`, `Transport`, `Bills`, `Other`), and current date.
  - **Read:** Display saved expenses ordered from newest to oldest.
  - **Update:** Tap any expense card to load its details into the form and update the record.
  - **Delete:** Remove individual expense entries cleanly by ID.
- **Real-Time Filtering, Search & Aggregation:**
  - Filter expenses by category (`All`, `Food`, `Transport`, `Bills`, `Other`) and search by title using SQL `WHERE` and `LIKE` clauses.
  - Dynamically calculate category and filtered totals using SQL `SUM(amount)`.

## Project Structure

```text
PersonalExpenceTracker/
├── Output_Screens/          # Output UI screenshots
├── src/
│   ├── app/
│   │   ├── _layout.tsx      # Root Stack layout wrapped with SQLiteProvider
│   │   └── index.tsx        # Main Expense Tracker UI & styles
│   └── db/
│       └── database.ts      # Database initialization & SQLite query helpers
├── package.json
└── README.md