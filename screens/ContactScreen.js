import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
// Linking: para abrir URLs externas
// TouchableOpacity: botão que diminui opacidade quando pressionado
import { Ionicons } from '@expo/vector-icons'; // Ícones
import Header from '../components/Header';

const ContactScreen = () => {
  const handleEmailPress = (param) => {
    if(param =="instagram"){
      Linking.openURL('https://www.instagram.com/?locale=pt_BR');
    }
    if(param =="whatsapp"){
      Linking.openURL('https://whatsapp.com///?locale=pt_BR');  
    }    
    else{
      Linking.openURL('mailto:contato@seucharme.com.br'); // Abre cliente de email
    }
  };

  return (
    <View style={styles.container}>
      <Header logo={require('../assets/logo.png')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Entre em Contato</Text>
        
        <TouchableOpacity style={styles.contactItem} onPress={()=> handleEmailPress("email")}>
          <Ionicons name="mail" size={30} color="#E84855" />
          <Text style={styles.contactText}>contato@seucharme.com.br</Text>
        </TouchableOpacity>
        
        <View style={styles.socialMedia}>
          {/* Container para ícones sociais */}
          <TouchableOpacity style={styles.socialIcon} onPress={() => handleEmailPress("instagram")}>
            <Ionicons name="logo-instagram" size={32} color="#E84855"  />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialIcon}  onPress={() => handleEmailPress("whatsapp")}>
            <Ionicons name="logo-whatsapp" size={32} color="#E84855"  />
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEFFEA',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 30,
    color: '#231F20',
    textAlign: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#231F20',
  },
  socialMedia: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  socialIcon: {
    marginHorizontal: 15,
  },
});


export default ContactScreen;