import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants';
import { useExpenses } from '../hooks/useExpenses';
import { CategoryBadge } from '../components/CategoryBadge';
import { format } from 'date-fns';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'ExpenseDetail'>;

export function ExpenseDetailScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { categories } = useExpenses();
  const { expense } = route.params;

  const category = categories.find(c => c.id === expense.categoryId);
  const formattedDate = format(new Date(expense.date), 'MMMM d, yyyy');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.amountSection}>
        <Text style={styles.amountLabel}>Total Amount</Text>
        <Text style={styles.amount}>${expense.amount.toFixed(2)}</Text>
        <CategoryBadge category={category} />
      </View>

      {expense.receiptUri && (
        <View style={styles.receiptContainer}>
          <Text style={styles.sectionLabel}>Receipt</Text>
          <Image
            source={{ uri: expense.receiptUri }}
            style={styles.receipt}
            resizeMode="contain"
          />
        </View>
      )}

      <View style={styles.detailsCard}>
        <DetailRow label="Vendor" value={expense.vendor} />
        <DetailRow label="Date" value={formattedDate} />
        {expense.description ? (
          <DetailRow label="Description" value={expense.description} />
        ) : null}
        <DetailRow
          label="Added"
          value={format(new Date(expense.createdAt), 'MMM d, yyyy h:mm a')}
          muted
        />
      </View>

      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => navigation.navigate('EditExpense', { expense })}
        activeOpacity={0.8}
      >
        <Text style={styles.editBtnText}>Edit Expense</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function DetailRow({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, muted && styles.rowValueMuted]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 40 },
  amountSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  amountLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  amount: {
    color: COLORS.gold,
    fontSize: 42,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 14,
  },
  receiptContainer: {
    marginBottom: 20,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: 10,
  },
  receipt: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  rowValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
  rowValueMuted: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  editBtn: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  editBtnText: {
    color: COLORS.gold,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
