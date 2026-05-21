export const COLORS = {
  background: '#0F0F0F',
  surface: '#1A1A1A',
  surfaceElevated: '#242424',
  border: '#2E2E2E',
  gold: '#C9A96E',
  goldLight: '#E0C48A',
  goldDark: '#A07840',
  text: '#F5F5F5',
  textSecondary: '#9A9A9A',
  textMuted: '#555555',
  error: '#CF6679',
  success: '#6BAE8F',
  white: '#FFFFFF',
};

export const FONTS = {
  heading: 'PlayfairDisplay_700Bold',
  headingRegular: 'PlayfairDisplay_400Regular',
  body: 'System',
};

export const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍽️', color: '#E07B6A' },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: '#6A8FE0' },
  { id: 'accommodation', name: 'Accommodation', icon: '🏨', color: '#9B6AE0' },
  { id: 'office', name: 'Office & Supplies', icon: '💼', color: '#6AB5E0' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎭', color: '#E0A96A' },
  { id: 'utilities', name: 'Utilities', icon: '⚡', color: '#6AE0A9' },
  { id: 'medical', name: 'Medical & Health', icon: '🏥', color: '#E06A9B' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#C9A96E' },
  { id: 'other', name: 'Other', icon: '📋', color: '#7A7A7A' },
];

export const STORAGE_KEYS = {
  expenses: 'ledger_expenses',
  categories: 'ledger_categories',
};
