import React from 'react';
// You can import supported modules from npm

import { NavigationContainer } from '@react-navigation/native';

// or any files within the Snack
import StackNavigator from './navigation/appNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
    // https://coolors.co/231f20-feffea-ff9b71-e84855 - paleta
  );
}
