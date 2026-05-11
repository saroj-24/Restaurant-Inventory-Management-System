import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
} from 'react-native';
import { InventoryItem } from '@/types';
import { colors, spacing, radius, typography } from '@/theme';
import { useAppDispatch } from '../store/store';
import { addToOrder } from '../store/slices/orderSlice';
import ItemAvatar from './ItemAvatar'; // ← import

type Props = {
  visible: boolean;
  item: InventoryItem;
  defaultQuantity: number;
  estimatedDays: number;
  isLoading?: boolean;
  onClose: () => void;
  onSuccess: (quantity: number) => void;
};

const AddToOrderSheet: React.FC<Props> = ({
  visible,
  item,
  defaultQuantity,
  onClose,
  onSuccess,
}) => {
  const [quantity, setQuantity] = useState(defaultQuantity);
  const slideAnim = React.useRef(new Animated.Value(300)).current;
  const dispatch = useAppDispatch();

  useEffect(() => {
    setQuantity(defaultQuantity);
  }, [defaultQuantity]);

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  const handleAdd = () => {
    if (!item) return;
    dispatch(addToOrder({ item, quantity }));
    onSuccess(quantity);
  };

  if (!item) return null;

  const estimatedDaysForCurrentQty =
    item.avgDailyUsage > 0 ? Math.floor(quantity / item.avgDailyUsage) : 0;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      />
      <Animated.View
        style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}
      >
        <View style={styles.handle} />
        <Text style={styles.title}>Add to Order List</Text>
        <View style={styles.section}>
          <Text style={styles.label}>Item</Text>
          <View style={styles.itemRow}>
            <ItemAvatar name={item.name} size={36} />
            <Text style={styles.itemName}>{item.name}</Text>
          </View>
        </View>

        {/* Quantity Stepper */}
        <View style={styles.section}>
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setQuantity(q => Math.max(1, q - 1))}
            >
              <Text style={styles.stepBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantityText}>
              {quantity} {item.unit}
            </Text>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setQuantity(q => q + 1)}
            >
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.estimatedDays}>
            Estimated to last{' '}
            <Text style={styles.estimatedDaysValue}>
              {estimatedDaysForCurrentQty} days
            </Text>
          </Text>
        </View>

        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addBtnText}>Add to Order List</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.xl,
    paddingBottom: 40,
    paddingTop: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.xl,
  },
  label: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
  },
  itemName: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.md,
    padding: spacing.xs,
  },
  stepBtn: {
    width: 44,
    height: 44,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 1,
  },
  stepBtnText: {
    fontSize: 22,
    color: colors.primary,
    fontWeight: '600',
    lineHeight: 26,
  },
  quantityText: {
    flex: 1,
    textAlign: 'center',
    ...typography.h3,
    color: colors.textPrimary,
  },
  estimatedDays: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  estimatedDaysValue: {
    color: colors.primary,
    fontWeight: '600',
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addBtnText: {
    ...typography.h4,
    color: colors.textOnPrimary,
  },
  cancelBtn: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  cancelBtnText: {
    ...typography.bodyMedium,
    color: colors.primary,
  },
});

export default AddToOrderSheet;
