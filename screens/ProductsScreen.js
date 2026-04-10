import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
// FlatList é otimizado para listas longas (renderiza apenas itens visíveis)
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import {createStaticNavigation} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BuyScreen from './BuyScreen';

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
    name: 'Calça Reta Preta',
    description: 'R$ 199,90',
    image: require('../assets/calcaReta.png'),
  },
  {
    id: '4', // Chave única obrigatória
    name: 'Calça Clochard Marinho',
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

const ProductsScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/logo.png')} />

      <FlatList
        data={products} // Fonte de dados
        keyExtractor={(item) => item.id} // Extrai chaves únicas
        renderItem={(
          { item } // Como renderizar cada item
        ) => (
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate ('Buy')}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent} // Estilo da lista
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEFFEA',
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
  },
  productImage: {
    width: '100%',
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
  },
});

export default ProductsScreen;
