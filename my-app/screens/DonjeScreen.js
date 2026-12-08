import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

function DonjeScreen({ navigation }) {
  return (
    <View >
      <Text >
        Hello from Donje screen!
      </Text>

      <Button
        title="Go to Main Screen"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}


export default DonjeScreen;