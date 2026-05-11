import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useLazyGetReorderPlanQuery } from '../store/api/inventoryApi';
import ReorderItemCard from '../components/ReorderItemCard';
import AIInsightCard from '../components/AIInsightCard';
import { ReorderSuggestion, RootStackParamList } from '@/types';
import { colors, spacing, radius, typography } from '@/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

const formatTime = (isoString: string): string => {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
};

const ReorderPlanScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const [fetchPlan, { data, isLoading, isError, isUninitialized }] =
    useLazyGetReorderPlanQuery();

  const handleGenerate = useCallback(() => {
    fetchPlan();
  }, [fetchPlan]);

  const handleSuggestionPress = (suggestion: ReorderSuggestion) => {
    navigation.navigate('ItemDetails', {
      item: suggestion.item,
      suggestion,
    });
  };

  const renderBody = () => {
    if (isUninitialized) {
      return (
        <View style={styles.initialState}>
          <MaterialIcons
            name="assignment"
            size={56}
            color={colors.textTertiary}
          />
          <Text style={styles.initialTitle}>No Plan Generated</Text>
          <Text style={styles.initialSubtitle}>
            Tap "Generate Reorder Plan" to analyse your inventory and get
            AI-powered reorder suggestions.
          </Text>
        </View>
      );
    }

    if (isLoading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Analysing inventory...</Text>
        </View>
      );
    }

    if (isError) {
      return (
        <View style={styles.centered}>
          <MaterialIcons
            name="warning-amber"
            size={48}
            color={colors.warning}
          />
          <Text style={styles.errorTitle}>Failed to Generate Plan</Text>
          <Text style={styles.errorSubtitle}>
            Could not connect to the server. Please try again.
          </Text>
        </View>
      );
    }

    if (data?.allWellStocked || data?.suggestions.length === 0) {
      return (
        <View style={styles.centered}>
          <View style={styles.wellStockedCard}>
            <MaterialIcons
              name="check-circle"
              size={36}
              color={colors.inStock}
            />
            <Text style={styles.wellStockedTitle}>
              All items are well-stocked!
            </Text>
            <Text style={styles.wellStockedSubtitle}>No reorders needed.</Text>
          </View>
        </View>
      );
    }

    return (
      <FlatList
        data={data.suggestions}
        keyExtractor={s => s.item._id}
        renderItem={({ item: suggestion }) => (
          <ReorderItemCard
            suggestion={suggestion}
            onPress={handleSuggestionPress}
          />
        )}
        ListHeaderComponent={
          <View>
            {data.aiInsight && <AIInsightCard insight={data.aiInsight} />}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Suggested Items</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {data.suggestions.length} items
                </Text>
              </View>
            </View>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reorder Plan</Text>
        <TouchableOpacity
          onPress={handleGenerate}
          style={styles.refreshBtn}
          disabled={isLoading}
        >
          <MaterialIcons name="refresh" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
      {data && !isUninitialized && (
        <View style={styles.timestampRow}>
          <MaterialIcons
            name="schedule"
            size={13}
            color={colors.textSecondary}
          />
          <Text style={styles.timestamp}>
            Last generated: Today, {formatTime(data.generatedAt)}
          </Text>
        </View>
      )}
      <TouchableOpacity
        style={[styles.generateBtn, isLoading && styles.generateBtnDisabled]}
        onPress={handleGenerate}
        disabled={isLoading}
        activeOpacity={0.8}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.textOnPrimary} size="small" />
        ) : (
          <>
            <MaterialIcons
              name="assignment"
              size={20}
              color={colors.textOnPrimary}
            />
            <Text style={styles.generateBtnText}>Generate Reorder Plan</Text>
          </>
        )}
      </TouchableOpacity>
      <View style={styles.body}>{renderBody()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop:60,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  refreshBtn: {
    position: 'absolute',
    right: spacing.lg,
  },
  timestampRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  timestamp: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  generateBtnDisabled: { opacity: 0.7 },
  generateBtnText: {
    ...typography.h4,
    color: colors.textOnPrimary,
  },
  body: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  countBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  countText: {
    ...typography.captionMedium,
    color: colors.primary,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xxl,
  },
  initialState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    gap: spacing.md,
  },
  initialTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  initialSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  errorTitle: { ...typography.h3, color: colors.textPrimary },
  errorSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  wellStockedCard: {
    backgroundColor: colors.successBg,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    gap: spacing.sm,
  },
  wellStockedTitle: {
    ...typography.h4,
    color: colors.inStock,
    textAlign: 'center',
  },
  wellStockedSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
});

export default ReorderPlanScreen;
