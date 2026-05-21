import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';
import { format } from 'date-fns';

interface Props {
  monthlyTotal: number;
  totalCount: number;
}

export function SummaryCard({ monthlyTotal, totalCount }: Props) {
  const currentMonth = format(new Date(), 'MMMM yyyy');

  return (
    <View style={styles.card}>
      <View style={styles.goldLine} />
      <Text style={styles.label}>{currentMonth}</Text>
      <Text style={styles.amount}>${monthlyTotal.toFixed(2)}</Text>
      <Text style={styles.sub}>{totalCount} expenses this month</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  goldLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: COLORS.gold,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 6,
    marginTop: 6,
  },
  amount: {
    color: COLORS.gold,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  sub: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
});
