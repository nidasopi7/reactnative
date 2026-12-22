import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MainScreen from './screens/MainScreen';
import DonjeScreen from './screens/DonjeScreen';
import ListScreen from './screens/ListScreen';
import ButtonScreen from './screens/ButtonScreen';

import MenuScreens from './screens/MenuScreens';
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">

        <Stack.Screen
          name="Main"
          component={MainScreen}
        />

         <Stack.Screen
          name="Menu"
          component={MenuScreens}
        />

        <Stack.Screen
          name="Donje"
          component={DonjeScreen}
        />
        <Stack.Screen
          name="List"
          component={ListScreen}
        />
        <Stack.Screen
          name="ButtonScreen"
          component={ButtonScreen}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
}