import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ReorderSuggestion } from '@/types';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import ItemAvatar from './ItemAvatar';
import { colors, spacing, radius, typography } from '@/theme';

interface Props {
  suggestion: ReorderSuggestion;
  onPress: (suggestion: ReorderSuggestion) => void;
}

const ReorderItemCard: React.FC<Props> = ({ suggestion, onPress }) => {
  const { item, suggestedQuantity, priority } = suggestion;

  return (
    <TouchableOpacity
      style={[styles.card, priority === 'high' && styles.highPriorityBorder]}
      onPress={() => onPress(suggestion)}
      activeOpacity={0.7}
    >
      <ItemAvatar name={item.name} imageKey={item.image} size={44} />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{item.name}</Text>
          <StatusBadge status={item.status} />
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.suggested}>
            Suggested:{' '}
            <Text style={styles.suggestedValue}>
              {suggestedQuantity} {item.unit}
            </Text>
          </Text>
          <PriorityBadge priority={priority} />
        </View>
      </View>
      <MaterialIcons
        name="chevron-right"
        size={22}
        color={colors.textTertiary}
      />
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
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  highPriorityBorder: {
    borderColor: '#FECACA',
    backgroundColor: '#FFF8F8',
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: spacing.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: spacing.sm,
  },
  name: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  suggested: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  suggestedValue: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default ReorderItemCard;
