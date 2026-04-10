import React from 'react';
import BuyScreen from '../screens/BuyScreen';
import CartScreen from '../screens/CartScreen';

import { createStackNavigator } from '@react-navigation/stack';
import TabNavigation from './stackNavigator';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'slide_from_bottom' }}>
      <Stack.Screen name="Tab" component={TabNavigation} />
      <Stack.Screen
        name="Buy"
        component={BuyScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
