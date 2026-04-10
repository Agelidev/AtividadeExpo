import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Header from '../components/Header';

const images = [
  require('../assets/cliente1.jpg'),
  require('../assets/cliente2.jpg'),
  require('../assets/cliente3.jpg'),
  require('../assets/cliente4.jpg'),
  // Adicione mais imagens conforme necessário
];

const GalleryScreen = () => {
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/logo.png')} />
      
      <Text style={styles.title}>Clientes satisfeitas!</Text>
      
      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <Image source={item} style={styles.galleryImage} />
        )}
        contentContainerStyle={styles.galleryContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEFFEA',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
    color: '#E84855',
  },
  galleryContainer: {
    padding: 10,
    marginRight: 15,
  },
  galleryImage: {
    width: '50%',
    height: 200,
    margin: '1%',
    borderRadius: 8,
  },
});

export default GalleryScreen;