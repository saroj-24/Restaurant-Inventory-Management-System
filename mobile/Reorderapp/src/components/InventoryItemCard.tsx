import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { InventoryItem } from '@/types';
import StatusBadge from './StatusBadge';
import ItemAvatar from './ItemAvatar';
import { colors, spacing, radius, typography } from '@/theme';


interface Props {
  item: InventoryItem;
  onPress: (item: InventoryItem) => void;
}

const InventoryItemCard: React.FC<Props> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <ItemAvatar name={item.name} imageKey={item.image} size={44} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.quantity}>
          {item.quantity} {item.unit}
        </Text>
      </View>
      <StatusBadge status={item.status} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xs,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  quantity: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default InventoryItemCard;
