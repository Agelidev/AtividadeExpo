import React from 'react'; 
import {View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const AboutScreen = () => {
  return (
    <ScrollView style = {styles.container}>
      <Header logo = {require('../assets/logo.png')} />
      <View style = {styles.content}>

        <Image source = {require ('../assets/logo.png')}
        style = {styles.image}
        resizeMode = "center"
        />

        <Text style= {styles.title}>
         A elegância na palma da sua mão!
        </Text> 

        <Text style = {styles.subtitle}>
         Quem somos?
        </Text> 

        <Text style = {styles.text}>
         Somos uma alfaiataria feminina que une elegância, conforto e sensibilidade. Criamos peças pensadas para valorizar o corpo real, respeitar sua essência e sempre acompanhar você com estilo.
        </Text>
      </View>
    </ScrollView>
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
    fontSize: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#E84855',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#FF9B71',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#231F20',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;
