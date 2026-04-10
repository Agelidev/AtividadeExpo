import React from 'react';
import { View, Text, Image, ScrollView, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import {useNavigation} from '@react-navigation/native';

import Header from '../components/Header';
import BuyScreen from './BuyScreen'

const products = [
  // Array de objetos com dados dos produtos
  {
    id: '1', // Chave única obrigatória
    name: 'Blazer Bege',
    description: 'R$ 255,90',
    image: require('../assets/blazerBege.png'),
  },
  {
    id: '2', // Chave única obrigatória
    name: 'Blazer Off White',
    description: 'R$ 235,90',
    image: require('../assets/blazerOffwhite.png'),
  },
  {
    id: '3', // Chave única obrigatória
    name: 'Calça Reta',
    description: 'R$ 199,90',
    image: require('../assets/calcaReta.png'),
  },
  {
    id: '4', // Chave única obrigatória
    name: 'Calça Clochard',
    description: 'R$ 256,00',
    image: require('../assets/clochardAzul.png'),
  },
  {
    id: '5', // Chave única obrigatória
    name: 'Colete Bege',
    description: 'R$ 155,50',
    image: require('../assets/colete.png'),
  },
  {
    id: '6', // Chave única obrigatória
    name: 'Pantalona Cinza',
    description: 'R$ 225,50',
    image: require('../assets/pantalonaCinza.png'),
  },
  // ... outros produtos
];

const HomeScreen = () => {
  const navigation = useNavigation();
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container}>
      {/* ScrollView permite rolar quando o conteúdo é maior que a tela */}
      <Header logo={require('../assets/logo.png')} />
      {/* Componente Header com a logo */}
      
      <Image 
        source={require('../assets/seublazerBanner.png')} 
        style={styles.banner}
        resizeMode="cover"
        />
        {/* Imagem de banner com ajuste para cobrir o espaço */}
      
      
      <View style={styles.content}>
        
        <Text style={styles.title}>Esse é o seu charme!</Text>
        <Text style={styles.text}>
          Suas peças favoritas aqui!
        </Text>

        <FlatList
        data={products} 
        keyExtractor={(item) => item.id} 
        numColumns={2}
        renderItem={({ item }) => ( 
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate('Buy')}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}/>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1,          // Ocupa todo o espaço disponível
    backgroundColor: '#FEFFEA', // Fundo branco
  },
  banner: {
    width: '100%', 
    height: 200,       // Altura fixa
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
    color: '#231F20',
    textAlign: 'center',
  },
  text:{
    color:'#FF9B71',
    textAlign: 'center'
  },

  listContent: {
    paddingTop: 20,
    alignItems: 'center',
  },
  productCard: {
    borderRadius: 10,
    margin: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
    width: 150,
    height: 250,
    justifyContent: 'center',
    elevation: 3,
  },
  productImage: {
    width: 150,
    height: 150,
  },
  productInfo: {
    padding: 20,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#231F20',
  },
  productDescription: {
    fontSize: 14,
    color: '#FF9B71',
  }
  // ... outros estilos
});

export default HomeScreen;