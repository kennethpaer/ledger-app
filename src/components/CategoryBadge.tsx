import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Category } from '../types';
import { COLORS } from '../constants';

interface Props {
  category?: Category;
  size?: 'sm' | 'md';
}

export function CategoryBadge({ category, size = 'md' }: Props) {
  if (!category) return null;
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: category.color + '22' }, isSmall && styles.badgeSm]}>
      <Text style={[styles.icon, isSmall && styles.iconSm]}>{category.icon}</Text>
      <Text style={[styles.name, { color: category.color }, isSmall && styles.nameSm]}>
        {category.name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  icon: {
    fontSize: 14,
    marginRight: 5,
  },
  iconSm: {
    fontSize: 11,
    marginRight: 3,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
  },
  nameSm: {
    fontSize: 11,
  },
});
