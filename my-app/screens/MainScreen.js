import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import MovieCard from '../components/MovieCard';

function MainScreen({ navigation }) {
  return (
    <View style={styles.container} >
      <Text style={styles.title}>
        Hello from Main screen!
      </Text>

      <MovieCard
         title="Interstellar"
         year={2014}
          genre="Sci-fi"
         rating={8.7}
      />
      <MovieCard
         title="Into the wild"
         year={223}
          genre="Sci-fi"
         rating={8.7}
      />
      <MovieCard
         title="The Dark Knight"
         year={2008}
          genre="Action"
         rating={9.0}
      />
       <Button
        title="Go to Button Screen"
        onPress={() => navigation.navigate('ButtonScreen')}
      />
      <Button
        title="Go to Donje Screen"
        onPress={() => navigation.navigate('Donje')}
      />
      <Button
        title="Go to List Screen"
        onPress={() => navigation.navigate('List')}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#f2f2f2',
    padding:10

  },
  title:{
    fontSize:30,
    fontWeight:'bold',
    textAlign: 'center',
    marginBottom:15
  }
})
export default MainScreen;