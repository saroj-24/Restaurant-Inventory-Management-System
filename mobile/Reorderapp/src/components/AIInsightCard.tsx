import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '@/theme';

interface Props {
  insight: string;
}

const AIInsightCard: React.FC<Props> = ({ insight }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialIcons name="auto-awesome" size={16} color={colors.primary} />
        <Text style={styles.title}>AI Insight</Text>
      </View>
      <Text style={styles.insight}>{insight}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h4,
    color: colors.primary,
  },
  insight: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default AIInsightCard;
