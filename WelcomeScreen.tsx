import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const WelcomeScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <TouchableOpacity>
          <Image
            source={require('./assets/arrow.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.skip}>SKIP</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>FITNESS APP</Text>

      <Image
        source={require('./assets/fit.png')}
        style={styles.girl}
        resizeMode="contain"
      />

      <TouchableOpacity style={styles.facebookRow}>
        <Text style={styles.facebookText}>SIGN UP WITH FACEBOOK</Text>
        <Image
          source={require('./assets/facebook.svg')}
          style={styles.facebookIcon}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.emailButton}>
        <Text style={styles.emailText}>SIGN UP WITH EMAIL</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    width: 373,
    height: 812,
    backgroundColor: '#F9CA54',
    paddingTop: 20,
    paddingHorizontal: 24,
    borderRadius: 30,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },


  skip: {
    color: '#FFFFFF',
    fontSize: 10,
    letterSpacing: 2
  },

  title: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 30,
    lineHeight: 2
  },

  girl: {
    width: 280,
    height: 470,
    alignSelf: 'center',
    marginTop: 40,
  },

  facebookRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },

  facebookText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 10,
  },

  facebookIcon: {
    width: 26,
    height: 26,
  },

  emailButton: {
    width: '100%',
    height: 70,
    backgroundColor: '#EAEAEA',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },

  emailText: {
    color: '#D8A62A',
    fontSize: 18,
    fontWeight: '700',
  },
});