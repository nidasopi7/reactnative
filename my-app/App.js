import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MainScreen from './screens/MainScreen';
import DonjeScreen from './screens/DonjeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">

        <Stack.Screen
          name="Main"
          component={MainScreen}
        />

        <Stack.Screen
          name="Donje"
          component={DonjeScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}