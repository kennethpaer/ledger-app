import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, Category } from '../types';
import { STORAGE_KEYS, DEFAULT_CATEGORIES } from '../constants';

export async function loadExpenses(): Promise<Expense[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.expenses);
  return raw ? JSON.parse(raw) : [];
}

export async function saveExpenses(expenses: Expense[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.expenses, JSON.stringify(expenses));
}

export async function addExpense(expense: Expense): Promise<void> {
  const expenses = await loadExpenses();
  expenses.unshift(expense);
  await saveExpenses(expenses);
}

export async function updateExpense(updated: Expense): Promise<void> {
  const expenses = await loadExpenses();
  const idx = expenses.findIndex(e => e.id === updated.id);
  if (idx !== -1) {
    expenses[idx] = updated;
    await saveExpenses(expenses);
  }
}

export async function deleteExpense(id: string): Promise<void> {
  const expenses = await loadExpenses();
  await saveExpenses(expenses.filter(e => e.id !== id));
}

export async function loadCategories(): Promise<Category[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.categories);
  return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
}

export async function saveCategories(categories: Category[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
}
