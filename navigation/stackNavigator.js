import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import ProductsScreen from '../screens/ProductsScreen';
import GalleryScreen from '../screens/GalleryScreen';
import ContactScreen from '../screens/ContactScreen';

const Tab = createBottomTabNavigator();

const StackNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Produtos') {
            iconName = focused ? 'bag' : 'bag-outline';
          } else if (route.name === 'Galeria') {
            iconName = focused ? 'images' : 'images-outline';
          } else if (route.name === 'Contato') {
           iconName = focused ? 'mail' : 'mail-outline';
          } else if (route.name === 'Sobre') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#E84855',
        tabBarInactiveTintColor: '#E84855',
        tabBarStyle: {
        backgroundColor: '#FDFFD6', 
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Produtos" component={ProductsScreen} />
      <Tab.Screen name="Galeria" component={GalleryScreen} />
      <Tab.Screen name="Contato" component={ContactScreen} />
      <Tab.Screen name="Sobre" component={AboutScreen} />

    </Tab.Navigator>
  );
};

export default StackNavigator;