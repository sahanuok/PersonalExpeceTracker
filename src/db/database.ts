import * as SQLite from 'expo-sqlite';

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
}

// 1. Initialize database and create the expenses table
export async function initDatabase(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

// 2. CREATE: Insert a new expense
export async function addExpense(
  db: SQLite.SQLiteDatabase,
  title: string,
  amount: number,
  category: string
) {
  const date = new Date().toISOString().split('T')[0]; // e.g., "2026-11-23"
  const result = await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title, amount, category, date]
  );
  return result.lastInsertRowId;
}

// 3. READ: Fetch filtered & searched expenses (newest first)
export async function getFilteredExpenses(
  db: SQLite.SQLiteDatabase,
  categoryFilter: string,
  searchQuery: string
): Promise<Expense[]> {
  const trimmedSearch = `%${searchQuery.trim()}%`;

  if (categoryFilter === 'All') {
    return await db.getAllAsync<Expense>(
      'SELECT * FROM expenses WHERE title LIKE ? ORDER BY id DESC',
      [trimmedSearch]
    );
  } else {
    return await db.getAllAsync<Expense>(
      'SELECT * FROM expenses WHERE category = ? AND title LIKE ? ORDER BY id DESC',
      [categoryFilter, trimmedSearch]
    );
  }
}

// 4. AGGREGATE: Calculate total amount for current filter & search
export async function getFilteredTotal(
  db: SQLite.SQLiteDatabase,
  categoryFilter: string,
  searchQuery: string
): Promise<number> {
  const trimmedSearch = `%${searchQuery.trim()}%`;

  if (categoryFilter === 'All') {
    const row = await db.getFirstAsync<{ total: number | null }>(
      'SELECT SUM(amount) AS total FROM expenses WHERE title LIKE ?',
      [trimmedSearch]
    );
    return row?.total ?? 0;
  } else {
    const row = await db.getFirstAsync<{ total: number | null }>(
      'SELECT SUM(amount) AS total FROM expenses WHERE category = ? AND title LIKE ?',
      [categoryFilter, trimmedSearch]
    );
    return row?.total ?? 0;
  }
}

// 5. UPDATE: Edit an existing expense by ID
export async function updateExpense(
  db: SQLite.SQLiteDatabase,
  id: number,
  title: string,
  amount: number,
  category: string
) {
  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title, amount, category, id]
  );
}

// 6. DELETE: Remove an expense by ID
export async function deleteExpense(db: SQLite.SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}