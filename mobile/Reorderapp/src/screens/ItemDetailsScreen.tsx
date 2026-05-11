import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { RootStackParamList } from '@/types';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import AddToOrderSheet from '../components/AddToOrderSheet';
import ItemAvatar from '../components/ItemAvatar';
import { colors, spacing, radius, typography } from '@/theme';
import {
  useGetInventoryQuery,
  useAddToOrderMutation,
} from '../store/api/inventoryApi';

type RouteType = RouteProp<RootStackParamList, 'ItemDetails'>;

const ItemDetailsScreen: React.FC = () => {
  const route = useRoute<RouteType>();
  const { item: routeItem, suggestion } = route.params;
  const [sheetVisible, setSheetVisible] = useState(false);
  const [addToOrder, { isLoading: isOrdering }] = useAddToOrderMutation();
  const { data } = useGetInventoryQuery();
  const item = data?.items.find(i => i._id === routeItem._id) ?? routeItem;

  const daysOfStockLeft =
    item.avgDailyUsage > 0 ? Math.floor(item.quantity / item.avgDailyUsage) : 0;

  const suggestedQuantity =
    suggestion?.suggestedQuantity ??
    Math.max(Math.ceil(item.avgDailyUsage * 8), item.threshold * 2);

  const estimatedDays =
    item.avgDailyUsage > 0
      ? Math.floor(suggestedQuantity / item.avgDailyUsage)
      : 0;

  const handleAddSuccess = async (quantity: number): Promise<void> => {
    try {
      await addToOrder({ id: item._id, quantity }).unwrap();
      setSheetVisible(false);
      Alert.alert(
        'Order Placed',
        `${item.name} (${quantity} ${item.unit}) added. Stock updated successfully.`,
        [{ text: 'OK' }],
      );
    } catch {
      Alert.alert('Error', 'Failed to update stock. Please try again.');
    }
  };

  const hasSuggestion = !!suggestion;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heroCard}>
          <ItemAvatar name={item.name} size={80} />
          <View style={styles.heroInfo}>
            <Text style={styles.heroName}>{item.name}</Text>
            <StatusBadge status={item.status} />
          </View>
          {hasSuggestion && (
            <View style={styles.priorityRow}>
              <PriorityBadge priority={suggestion.priority} />
            </View>
          )}
          <Text style={styles.heroDescription}>{item.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stock Overview</Text>
          <View style={styles.card}>
            <StockRow
              label="Current Stock"
              value={`${item.quantity} ${item.unit}`}
              valueColor={
                item.quantity === 0 ? colors.outOfStock : colors.textPrimary
              }
            />
            <Divider />
            <StockRow
              label="Threshold (Min)"
              value={`${item.threshold} ${item.unit}`}
            />
            <Divider />
            <StockRow
              label="Average Daily Usage"
              value={`${item.avgDailyUsage} ${item.unit}/day`}
            />
            <Divider />
            <StockRow
              label="Days of Stock Left"
              value={`${daysOfStockLeft} days`}
              valueColor={
                daysOfStockLeft === 0 ? colors.outOfStock : colors.textPrimary
              }
            />
          </View>
        </View>

        {hasSuggestion && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reorder Recommendation</Text>
            <View style={styles.recommendationCard}>
              <Text style={styles.recLabel}>Suggested Quantity</Text>
              <Text style={styles.recQuantity}>
                {suggestedQuantity} {item.unit}
              </Text>
              <Text style={styles.recEstimate}>
                This quantity will last approximately{' '}
                <Text style={styles.recEstimateHighlight}>
                  {estimatedDays} days
                </Text>{' '}
                based on average usage.
              </Text>
            </View>
          </View>
        )}

        {hasSuggestion && suggestion.reasons.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Why this item?</Text>
            <View style={styles.card}>
              {suggestion.reasons.map((reason, index) => (
                <View key={index} style={styles.reasonRow}>
                  <MaterialIcons
                    name="check-circle"
                    size={16}
                    color={colors.inStock}
                  />
                  <Text style={styles.reasonText}>{reason}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 90 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.addBtn, isOrdering && styles.addBtnDisabled]}
          onPress={() => setSheetVisible(true)}
          activeOpacity={0.85}
          disabled={isOrdering}
        >
          {isOrdering ? (
            <ActivityIndicator size="small" color={colors.textOnPrimary} />
          ) : (
            <MaterialIcons
              name="shopping-cart"
              size={20}
              color={colors.textOnPrimary}
            />
          )}
          <Text style={styles.addBtnText}>
            {isOrdering ? 'Updating...' : 'Add to Order List'}
          </Text>
        </TouchableOpacity>
      </View>

      <AddToOrderSheet
        visible={sheetVisible}
        item={item}
        defaultQuantity={suggestedQuantity}
        estimatedDays={estimatedDays}
        isLoading={isOrdering}
        onClose={() => setSheetVisible(false)}
        onSuccess={handleAddSuccess}
      />
    </SafeAreaView>
  );
};

const StockRow: React.FC<{
  label: string;
  value: string;
  valueColor?: string;
}> = ({ label, value, valueColor }) => (
  <View style={rowStyles.row}>
    <Text style={rowStyles.label}>{label}</Text>
    <Text style={[rowStyles.value, valueColor ? { color: valueColor } : null]}>
      {value}
    </Text>
  </View>
);

const Divider: React.FC = () => <View style={rowStyles.divider} />;

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  label: { ...typography.body, color: colors.textSecondary },
  value: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  divider: { height: 1, backgroundColor: colors.divider },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  content: { paddingBottom: 16 },
  heroCard: {
    backgroundColor: colors.surface,
    margin: spacing.lg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'flex-start',
    shadowColor: colors.shadowMd,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  heroInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  heroName: { ...typography.h1, color: colors.textPrimary },
  priorityRow: { marginBottom: spacing.sm },
  heroDescription: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: spacing.xs,
  },
  section: { marginHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  recommendationCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#D1D5FF',
  },
  recLabel: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  recQuantity: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  recEstimate: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  recEstimateHighlight: { color: colors.primary, fontWeight: '600' },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  reasonText: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 24,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
  addBtnDisabled: {
    opacity: 0.7,
  },
  addBtnText: { ...typography.h4, color: colors.textOnPrimary },
});

export default ItemDetailsScreen;
