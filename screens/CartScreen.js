import { View, Text, StyleSheet, Image,TouchableOpacity } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';

const CartScreen = () => {
  const navigation = useNavigation();
  return (
    <View>
      <View style={styles.header}>
       <TouchableOpacity onPress={() => navigation.goBack()}>
      <Feather name="arrow-left" size={24} style={styles.icon} />
      </TouchableOpacity>
      <Image source={require('../assets/logo.png')} style={styles.logo} />       
      <View style={{width: 24}}/>
      </View>
      
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: "space-between",
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#FDFFD6',
  },
  logo: {
    width: 150,
    height: 50,
  },
  icon: {
    color: '#231F20',
  },
});

export default CartScreen;
