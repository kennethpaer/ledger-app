import { useState, useEffect, useCallback } from 'react';
import { Expense, Category } from '../types';
import {
  loadExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
  loadCategories,
  saveCategories,
} from '../storage/expenses';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [exps, cats] = await Promise.all([loadExpenses(), loadCategories()]);
    setExpenses(exps);
    setCategories(cats);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (expense: Expense) => {
    await addExpense(expense);
    setExpenses(prev => [expense, ...prev]);
  }, []);

  const update = useCallback(async (expense: Expense) => {
    await updateExpense(expense);
    setExpenses(prev => prev.map(e => (e.id === expense.id ? expense : e)));
  }, []);

  const remove = useCallback(async (id: string) => {
    await deleteExpense(id);
    setExpenses(prev => prev.filter(e => e.id !== id));
  }, []);

  const updateCategories = useCallback(async (cats: Category[]) => {
    await saveCategories(cats);
    setCategories(cats);
  }, []);

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  const monthlyExpenses = expenses.filter(e => {
    const now = new Date();
    const expDate = new Date(e.date);
    return (
      expDate.getMonth() === now.getMonth() &&
      expDate.getFullYear() === now.getFullYear()
    );
  });

  const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

  return {
    expenses,
    categories,
    loading,
    refresh,
    add,
    update,
    remove,
    updateCategories,
    totalAmount,
    monthlyTotal,
  };
}
