import type { SQLiteDatabase } from 'expo-sqlite';

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
}


export async function initDatabase(db: SQLiteDatabase) {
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

// Validation helper
function validateExpenseInput(title: string, amount: number, category: string) {
  if (!title || !title.trim()) {
    throw new Error('Expense title cannot be empty.');
  }
  if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
    throw new Error('Amount must be a valid number greater than 0.');
  }
  if (!category || !category.trim()) {
    throw new Error('Category cannot be empty.');
  }
}


export async function addExpense(
  db: SQLiteDatabase,
  title: string,
  amount: number,
  category: string
): Promise<number> {
  validateExpenseInput(title, amount, category);

  const date = new Date().toISOString().split('T')[0]; 
  const result = await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title.trim(), amount, category, date]
  );
  return result.lastInsertRowId;
}


export async function updateExpense(
  db: SQLiteDatabase,
  id: number,
  title: string,
  amount: number,
  category: string
): Promise<void> {
  if (!id || id <= 0) {
    throw new Error('Invalid expense ID.');
  }
  validateExpenseInput(title, amount, category);

  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title.trim(), amount, category, id]
  );
}


export async function deleteExpense(db: SQLiteDatabase, id: number): Promise<void> {
  if (!id || id <= 0) {
    throw new Error('Invalid expense ID.');
  }
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}


function buildFilterClause(filter: string, searchQuery: string) {
  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (filter && filter !== 'All') {
    conditions.push('category = ?');
    params.push(filter);
  }

  const trimmedSearch = searchQuery.trim();
  if (trimmedSearch !== '') {
    conditions.push('title LIKE ?');
    params.push(`%${trimmedSearch}%`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  return { whereClause, params };
}


export async function getFilteredExpenses(
  db: SQLiteDatabase,
  filter: string,
  searchQuery: string
): Promise<Expense[]> {
  const { whereClause, params } = buildFilterClause(filter, searchQuery);
  return await db.getAllAsync<Expense>(
    `SELECT * FROM expenses ${whereClause} ORDER BY id DESC`,
    params
  );
}


export async function getFilteredTotal(
  db: SQLiteDatabase,
  filter: string,
  searchQuery: string
): Promise<number> {
  const { whereClause, params } = buildFilterClause(filter, searchQuery);
  const result = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(amount), 0) AS total FROM expenses ${whereClause}`,
    params
  );
  return result?.total ?? 0;
}