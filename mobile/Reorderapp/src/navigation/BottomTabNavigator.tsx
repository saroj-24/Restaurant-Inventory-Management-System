import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import InventoryScreen from '../screens/InventoryScreen';
import ReorderPlanScreen from '../screens/ReorderPlanScreen';
import { BottomTabParamList } from '@/types';
import { colors} from '@/theme';

const Tab = createBottomTabNavigator<BottomTabParamList>();

interface TabIconProps {
  name: string;
  focused: boolean;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ name, focused, label }) => (
  <View style={styles.tabIconContainer}>
    <MaterialIcons
      name={name}
      size={24}
      color={focused ? colors.tabActive : colors.tabInactive}
    />
    <Text
      numberOfLines={1}
      style={[
        styles.tabLabel,
        { color: focused ? colors.tabActive : colors.tabInactive },
      ]}
    >
      {label}
    </Text>
  </View>
);

const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tab.Screen
        name="Inventory"
        component={InventoryScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="inventory" focused={focused} label="Inventory" />
          ),
        }}
      />
      <Tab.Screen
        name="ReorderPlan"
        component={ReorderPlanScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="assignment" focused={focused} label="Reorder Plan" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.tabBackground,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 85 : 70,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  tabBarItem: {
    height: '100%',
    paddingVertical: 0,
  },
  tabIconContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    width: 100,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
    width: '100%',
  },
});

export default BottomTabNavigator;
