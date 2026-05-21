import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { Category } from '../types';
import { COLORS } from '../constants';
import { useExpenses } from '../hooks/useExpenses';

const PRESET_COLORS = ['#E07B6A', '#6A8FE0', '#9B6AE0', '#6AB5E0', '#E0A96A', '#6AE0A9', '#E06A9B', '#C9A96E', '#7A7A7A'];
const PRESET_ICONS = ['🍽️', '🚗', '🏨', '💼', '🎭', '⚡', '🏥', '🛍️', '📋', '✈️', '🎓', '🏠', '💊', '🎮', '☕'];

export function CategoryManagerScreen() {
  const { categories, updateCategories } = useExpenses();
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('📋');
  const [newColor, setNewColor] = useState('#C9A96E');

  const handleAdd = async () => {
    if (!newName.trim()) {
      Alert.alert('Name Required', 'Please enter a category name.');
      return;
    }
    const newCat: Category = {
      id: uuidv4(),
      name: newName.trim(),
      icon: newIcon,
      color: newColor,
    };
    await updateCategories([...categories, newCat]);
    setNewName('');
    setNewIcon('📋');
    setNewColor('#C9A96E');
    setAdding(false);
  };

  const handleDelete = (cat: Category) => {
    Alert.alert(`Delete "${cat.name}"?`, 'This won\'t delete existing expenses in this category.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await updateCategories(categories.filter(c => c.id !== cat.id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={styles.title}>Categories</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.catRow}>
            <View style={[styles.catIcon, { backgroundColor: item.color + '22' }]}>
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
            </View>
            <Text style={styles.catName}>{item.name}</Text>
            <View style={[styles.colorDot, { backgroundColor: item.color }]} />
            <TouchableOpacity
              onPress={() => handleDelete(item)}
              style={styles.delBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.delBtnText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListFooterComponent={
          adding ? (
            <View style={styles.addForm}>
              <Text style={styles.addFormTitle}>New Category</Text>

              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={newName}
                onChangeText={setNewName}
                placeholder="Category name"
                placeholderTextColor={COLORS.textMuted}
                autoFocus
              />

              <Text style={styles.label}>Icon</Text>
              <View style={styles.iconGrid}>
                {PRESET_ICONS.map(icon => (
                  <TouchableOpacity
                    key={icon}
                    style={[styles.iconOption, newIcon === icon && styles.iconOptionSelected]}
                    onPress={() => setNewIcon(icon)}
                  >
                    <Text style={{ fontSize: 22 }}>{icon}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Color</Text>
              <View style={styles.colorGrid}>
                {PRESET_COLORS.map(color => (
                  <TouchableOpacity
                    key={color}
                    style={[styles.colorOption, { backgroundColor: color }, newColor === color && styles.colorOptionSelected]}
                    onPress={() => setNewColor(color)}
                  />
                ))}
              </View>

              <View style={styles.addFormActions}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setAdding(false)}
                >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmBtn} onPress={handleAdd}>
                  <Text style={styles.confirmBtnText}>Add Category</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity style={styles.addBtn} onPress={() => setAdding(true)}>
              <Text style={styles.addBtnText}>+ Add Category</Text>
            </TouchableOpacity>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: 20, paddingBottom: 40 },
  title: { color: COLORS.gold, fontSize: 24, fontWeight: '700', marginBottom: 20, marginTop: 8 },
  catRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginBottom: 10 },
  catIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  catName: { flex: 1, color: COLORS.text, fontSize: 15, fontWeight: '500' },
  colorDot: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  delBtn: { padding: 4 },
  delBtnText: { color: COLORS.textMuted, fontSize: 14 },
  addBtn: { backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.gold + '66', borderStyle: 'dashed', paddingVertical: 16, alignItems: 'center', marginTop: 4 },
  addBtnText: { color: COLORS.gold, fontSize: 15, fontWeight: '600' },
  addForm: { backgroundColor: COLORS.surface, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 18, marginTop: 10 },
  addFormTitle: { color: COLORS.text, fontSize: 16, fontWeight: '700', marginBottom: 16 },
  label: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '600', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8 },
  input: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 11, color: COLORS.text, fontSize: 15, marginBottom: 16 },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  iconOption: { width: 44, height: 44, borderRadius: 10, backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  iconOptionSelected: { borderColor: COLORS.gold, backgroundColor: COLORS.gold + '22' },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  colorOption: { width: 36, height: 36, borderRadius: 10 },
  colorOptionSelected: { borderWidth: 3, borderColor: COLORS.white },
  addFormActions: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, backgroundColor: COLORS.background, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, paddingVertical: 12, alignItems: 'center' },
  cancelBtnText: { color: COLORS.textSecondary, fontSize: 14, fontWeight: '600' },
  confirmBtn: { flex: 2, backgroundColor: COLORS.gold, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  confirmBtnText: { color: COLORS.background, fontSize: 14, fontWeight: '700' },
});
