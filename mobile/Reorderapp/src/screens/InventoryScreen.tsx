import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Platform,
  ListRenderItemInfo,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { InventoryItem, RootStackParamList } from '@/types';
import { colors, spacing, radius, typography } from '@/theme';
import { useGetInventoryQuery } from '../store/api/inventoryApi';
import InventoryItemCard from '../components/InventoryItemCard';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

const InventoryScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { data, isLoading, isError, refetch, isFetching } =
    useGetInventoryQuery();

  const filteredItems = (data?.items ?? []).filter((item: InventoryItem) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleItemPress = (item: InventoryItem): void => {
    navigation.navigate('ItemDetails', { item });
  };

  const renderItem = ({ item }: ListRenderItemInfo<InventoryItem>) => (
    <InventoryItemCard item={item} onPress={handleItemPress} />
  );

  const keyExtractor = (item: InventoryItem): string => item._id;

  const handleClearSearch = (): void => setSearchQuery('');

  const handleRefresh = (): void => {
    refetch();
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centeredContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading inventory...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centeredContainer}>
        <MaterialIcons name="warning-amber" size={48} color={colors.warning} />
        <Text style={styles.errorTitle}>Failed to Load</Text>
        <Text style={styles.errorSubtitle}>
          Could not connect to the server.
        </Text>
        <TouchableOpacity style={styles.retryBtn} onPress={refetch}>
          <Text style={styles.retryBtnText}>Try Again</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inventory Management</Text>
      </View>
      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={20}
          color={colors.textTertiary}
          style={styles.searchIconLeft}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          placeholderTextColor={colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 ? (
          <TouchableOpacity onPress={handleClearSearch}>
            <MaterialIcons name="close" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Inventory Items</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{filteredItems.length} items</Text>
        </View>
      </View>
      <FlatList<InventoryItem>
        data={filteredItems}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        refreshing={isFetching}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons
              name="inventory"
              size={56}
              color={colors.textTertiary}
            />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery
                ? `No results for "${searchQuery}"`
                : 'Your inventory is empty.'}
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.s72,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'ios' ? spacing.md : spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 1,
  },
  searchIconLeft: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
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
  listContent: {
    paddingBottom: 24,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  errorTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  errorSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  retryBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    marginTop: spacing.sm,
  },
  retryBtnText: {
    ...typography.bodyMedium,
    color: colors.textOnPrimary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl * 2,
    gap: spacing.sm,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
});

export default InventoryScreen;
