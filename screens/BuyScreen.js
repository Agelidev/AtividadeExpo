import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';




const BuyScreen = ({route}) => { 
  const navigation = useNavigation();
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

  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={24} style={styles.icon} />
        </TouchableOpacity>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <View style={{width: 24}}/>
        </View>
        <Image source={products.image} style={styles.img}/>
        <Text>{products.name}</Text>
        <Text>{products.description}</Text>

      <View style={styles.boxcarrinho}>
        <View style={styles.carrinho}>
        <TouchableOpacity style={styles.btn}>
         <Text style={styles.textocar}>Comprar</Text>
        </TouchableOpacity>
    

      <TouchableOpacity style={styles.btn}>
      <Text style={styles.textocar}>Adicionar ao carrinho</Text>
      </TouchableOpacity>
            </View>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: "space-between",
    flexDirection: 'row',
    padding: 20
  },
  logo: {
    width: 150,
    height: 50,
  },
  icon: {
    color: '#FF9B71',
  },
    img: {
    width: 100,
    height: 100,
  }
});


export default BuyScreen;