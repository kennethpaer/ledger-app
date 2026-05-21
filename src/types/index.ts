export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Expense {
  id: string;
  vendor: string;
  amount: number;
  date: string; // YYYY-MM-DD
  categoryId: string;
  description: string;
  receiptUri?: string;
  createdAt: string;
}

export type RootStackParamList = {
  Main: undefined;
  AddExpense: { receiptUri?: string; prefill?: Partial<Expense> };
  EditExpense: { expense: Expense };
  ReceiptCapture: undefined;
  CategoryManager: undefined;
  ExpenseDetail: { expense: Expense };
};
