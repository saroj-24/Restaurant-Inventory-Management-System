import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StockStatus } from '@/types';
import { colors, radius, typography } from '@/theme';

interface Props {
  status: StockStatus;
}
const STATUS_CONFIG: Record<
  StockStatus,
  { label: string; color: string; bg: string }
> = {
  in_stock: {
    label: 'In Stock',
    color: colors.inStock,
    bg: colors.inStockBg,
  },
  low_stock: {
    label: 'Low Stock',
    color: colors.lowStock,
    bg: colors.lowStockBg,
  },
  out_of_stock: {
    label: 'Out of Stock',
    color: colors.outOfStock,
    bg: colors.outOfStockBg,
  },
};
const StatusBadge: React.FC<Props> = ({ status }) => {
  const config = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.label, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  label: {
    ...typography.captionMedium,
    fontWeight: '600',
  },
});

export default StatusBadge;
