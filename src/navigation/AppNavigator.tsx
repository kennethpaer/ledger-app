import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants';
import { ExpenseListScreen } from '../screens/ExpenseListScreen';
import { ReceiptCaptureScreen } from '../screens/ReceiptCaptureScreen';
import { AddExpenseScreen } from '../screens/AddExpenseScreen';
import { EditExpenseScreen } from '../screens/EditExpenseScreen';
import { ExpenseDetailScreen } from '../screens/ExpenseDetailScreen';
import { CategoryManagerScreen } from '../screens/CategoryManagerScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions = {
  headerStyle: { backgroundColor: COLORS.background },
  headerTintColor: COLORS.gold,
  headerTitleStyle: { color: COLORS.text, fontWeight: '600' as const, fontSize: 16 },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: COLORS.background },
};

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={ExpenseListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReceiptCapture"
        component={ReceiptCaptureScreen}
        options={{ title: 'Scan Receipt', headerBackTitle: '' }}
      />
      <Stack.Screen
        name="AddExpense"
        component={AddExpenseScreen}
        options={{ title: 'Add Expense', headerBackTitle: '' }}
      />
      <Stack.Screen
        name="EditExpense"
        component={EditExpenseScreen}
        options={{ title: 'Edit Expense', headerBackTitle: '' }}
      />
      <Stack.Screen
        name="ExpenseDetail"
        component={ExpenseDetailScreen}
        options={{ title: 'Expense', headerBackTitle: '' }}
      />
      <Stack.Screen
        name="CategoryManager"
        component={CategoryManagerScreen}
        options={{ title: 'Categories', headerBackTitle: '' }}
      />
    </Stack.Navigator>
  );
}
