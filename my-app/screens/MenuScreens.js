import React from "react";
import { View, StyleSheet, Text, Button, TouchableOpacity } from "react-native";

function MenuScreens({navigation}){
    return(
        <View style={styles.container}>

            <Text style={styles.title}> Welcome to menu Screen</Text>

            <Text>Choose a Screen</Text>


            <Button
                title="Go to list screen"
                color="purple"
                onPress={()=>navigation.navigate('List')}
            >
            </Button>

            <TouchableOpacity
                activeOpacity={0.5}
                onPress={()=>navigation.navigate('Main')}
            >
                <Text>Go To Main Screen</Text>

            </TouchableOpacity>


            <TouchableOpacity
                activeOpacity={0.5}
                onPress={()=>navigation.navigate('Donje')}
            >
                <Text>Go To Donje Screen</Text>

            </TouchableOpacity>

            <TouchableOpacity
                activeOpacity={0.5}
                onPress={()=>navigation.navigate('ButtonScreen')}
            >
                <Text>Go To Buttons Screen</Text>

            </TouchableOpacity>


        </View>
    )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f1f5f9',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20,
  },

  customButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default MenuScreens
