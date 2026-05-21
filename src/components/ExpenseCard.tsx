import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Expense, Category } from '../types';
import { COLORS } from '../constants';
import { format } from 'date-fns';

interface Props {
  expense: Expense;
  category?: Category;
  onPress: () => void;
}

export function ExpenseCard({ expense, category, onPress }: Props) {
  const formattedDate = format(new Date(expense.date), 'MMM d');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: (category?.color ?? COLORS.gold) + '22' }]}>
        <Text style={styles.icon}>{category?.icon ?? '📋'}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.vendor} numberOfLines={1}>{expense.vendor}</Text>
        <Text style={styles.description} numberOfLines={1}>{expense.description}</Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>
      <Text style={styles.amount}>${expense.amount.toFixed(2)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  vendor: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 3,
  },
  date: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  amount: {
    color: COLORS.gold,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
