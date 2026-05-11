import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Priority } from '@/types';
import { colors, typography } from '@/theme';

interface Props {
  priority: Priority;
}
const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; icon: string; color: string }
> = {
  high: {
    label: 'High Priority',
    icon: 'local-fire-department',
    color: colors.highPriority,
  },
  medium: {
    label: 'Medium Priority',
    icon: 'warning-amber',
    color: colors.mediumPriority,
  },
};

const PriorityBadge: React.FC<Props> = ({ priority }) => {
  const config = PRIORITY_CONFIG[priority];

  return (
    <View style={styles.badge}>
      <MaterialIcons name={config.icon} size={14} color={config.color} />
      <Text style={[styles.label, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  label: {
    ...typography.captionMedium,
    fontWeight: '600',
  },
});

export default PriorityBadge;
