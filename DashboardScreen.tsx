import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

const DashboardScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Image
          source={require('./assets/brgB.svg')}
        />

        <Image
          source={require('./assets/ava.svg')}
        />
      </View>

      <Text style={styles.title}>DASHBOARD</Text>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.bigNumber}>512</Text>

          <Image
            source={require('./assets/info.svg')}
          />
        </View>

        <View style={styles.cardBottom}>
          <Text style={styles.cardText}>
            Calories{'\n'}
            remaining
          </Text>

          <Text style={styles.addText}>+ Add to Diary</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>567</Text>
          <Text style={styles.statLabel}>Goal</Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>+1 112</Text>
          <Text style={styles.statLabel}>Food</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>-123</Text>
          <Text style={styles.statLabel}>Exercise</Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>784</Text>
          <Text style={styles.statLabel}>Net</Text>
        </View>
      </View>

      <View style={styles.bottomBox}>
        <Text style={styles.profileTitle}>MY PROFILE</Text>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Shop Fitness Gear</Text>
          <Image
            source={require('./assets/arrowR.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Goals</Text>
          <Image
            source={require('./assets/arrowR.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Nutrition</Text>
          <Image
            source={require('./assets/arrowR.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Meals, Recipes & Foods</Text>
          <Image
            source={require('./assets/arrowR.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Apps & Devices</Text>
          <Image
            source={require('./assets/arrowR.svg')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>LOG OUT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    width: 373,
    height: 812,
    backgroundColor: '#ECECEC',
    borderRadius: 30,
    paddingTop: 20,
    paddingHorizontal: 22,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    textAlign: 'center',
    color: '#495982',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 28,
  },

  card: {
    backgroundColor: '#F3F3F3',
    borderRadius: 24,
    marginTop: 28,
    paddingTop: 24,
    paddingBottom: 22,
    paddingHorizontal: 22,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  bigNumber: {
    color: '#F0B52D',
    fontSize: 54,
    fontWeight: '700',
    lineHeight: 58,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
  },

  cardText: {
    color: '#495982',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 16,
  },

  addText: {
    color: '#F0B52D',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    marginTop: 22,
  },

  statItem: {
    width: 110,
  },

  statNumber: {
    color: '#495982',
    fontSize: 28,
    fontWeight: '700',
  },

  statLabel: {
    color: '#B9BDC7',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
  },

  bottomBox: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 356,
    backgroundColor: '#E3E3E3',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 36,
    paddingHorizontal: 62,
  },

  profileTitle: {
    textAlign: 'center',
    color: '#B9BDC7',
    fontSize: 18,
    fontWeight: '700',
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  menuText: {
    color: '#495982',
    fontSize: 16,
    fontWeight: '700',
  },

  logoutButton: {
    height: 70,
    backgroundColor: '#495982',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});