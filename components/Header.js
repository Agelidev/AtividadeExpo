import React from 'react-native'; 
import { View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';

const Header = ({ logo }) => {
  const navigation = useNavigation();
  return (
    <View style = {styles.header}>
      <View style = {{width:24}}/>
      <Image source = {logo} style = {styles.logo}resizeMode = "contain"/>
      <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
        <Feather name="shopping-cart" size={21} style={styles.icon} />
    </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    position: 'relative',
    padding: 20,     
    backgroundColor: '#FDFFD6', // Fundo branco
  },
  logo: {
    width: 150,         // Largura fixa
    height: 55, 
    alignSelf: 'flex-start',        // Altura fixa
  },
  icon: {
    position: 'absolute',
    alignItems: 'center',
    alignSelf: 'flex-end',  
    color: '#FF9B71',
  },
});

export default Header;