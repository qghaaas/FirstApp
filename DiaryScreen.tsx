import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const DiaryScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Image
          source={require('./assets/brg.svg')} 
        />

        <Image
          source={require('./assets/ava.svg')}
        />
      </View>

      <Text style={styles.today}>TODAY</Text>

      <Text style={styles.diary}>Diary</Text>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>BREAKFAST</Text>
          <View style={styles.cardRight}>
            <Text style={styles.calories}>270 cal</Text>
            <Image
              source={require('./assets/klp.svg')} 
            />
          </View>
        </View>
      </View>

      <View style={styles.foodItem}>
        <View>
          <Text style={styles.foodTitle}>• Strawberries - Raw</Text>
          <Text style={styles.foodSub}>1 cup, halves</Text>
        </View>
        <Text style={styles.foodValue}>50</Text>
      </View>

      <View style={styles.foodItem}>
        <View>
          <Text style={styles.foodTitle}>• 1 Scrambles Egg White</Text>
          <Text style={styles.foodSub}>1 eggs white</Text>
        </View>
        <Text style={styles.foodValue}>20</Text>
      </View>

      <View style={styles.foodItem}>
        <View>
          <Text style={styles.foodTitle}>• Honey</Text>
          <Text style={styles.foodSub}>100 gm</Text>
        </View>
        <Text style={styles.foodValue}>200</Text>
      </View>

      <View style={styles.card2}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>LUNCH</Text>
          <View style={styles.cardRight}>
            <Text style={styles.calories}>120 cal</Text>
            <Image
              source={require('./assets/klp.svg')}
            />
          </View>
        </View>
      </View>

      <View style={styles.foodItem}>
        <View>
          <Text style={styles.foodTitle}>• 100 % Apple Juice</Text>
          <Text style={styles.foodSub}>200 ml</Text>
        </View>
        <Text style={styles.foodValue}>120</Text>
      </View>

      <View style={styles.bottomBox}>
        <View style={styles.bottomHeader}>
          <Text style={styles.popular}>Popular exercises</Text>
          <Text style={styles.all}>All</Text>
        </View>

        <View style={styles.exerciseRow}>
          <View style={styles.exerciseItem}>
            <View style={styles.circle}>
              <Image
                source={require('./assets/run.svg')}
              />

              <View style={styles.badge}>
                <Text style={styles.badgeText}>2</Text>
              </View>
            </View>
            <Text style={styles.exerciseText}>Running</Text>
          </View>

          <View style={styles.exerciseItem}>
            <View style={styles.circle}>
              <Image
                source={require('./assets/swim.svg')}
              />
            </View>
            <Text style={styles.exerciseText}>Swimming</Text>
          </View>

          <View style={styles.exerciseItem}>
            <View style={styles.circle}>
              <Image
                source={require('./assets/gym.svg')}
              />
            </View>
            <Text style={styles.exerciseText}>Gym</Text>
          </View>

          <View style={styles.exerciseItem}>
            <View style={styles.activeCircle}>
              <Image
                source={require('./assets/cycling.svg')}
              />
            </View>
            <Text style={styles.activeExerciseText}>Cycling</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DiaryScreen;

const styles = StyleSheet.create({
  container: {
    width: 373,
    height: 812,
    backgroundColor: '#43527D',
    borderRadius: 30,
    paddingTop: 20,
    paddingHorizontal: 22,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  today: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 18,
  },

  diary: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 36,
    marginBottom: 22,
  },

  card: {
    height: 58,
    backgroundColor: '#536189',
    borderRadius: 18,
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginBottom: 18,
  },

  card2: {
    height: 58,
    backgroundColor: '#536189',
    borderRadius: 18,
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginTop: 28,
    marginBottom: 18,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  calories: {
    color: '#F3C33C',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 14,
  },

  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 24,
  },

  foodTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  foodSub: {
    color: '#6E7A9D',
    fontSize: 13,
    marginTop: 2,
  },

  foodValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  bottomBox: {
    height: 220,
    backgroundColor: '#4B597F',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 26,
    paddingHorizontal: 22,
  },

  bottomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  popular: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  all: {
    color: '#F3C33C',
    fontSize: 16,
    fontWeight: '700',
  },

  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  exerciseItem: {
    alignItems: 'center',
  },

  circle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#5A678C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#F3C33C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  exerciseText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 10,
  },

  activeExerciseText: {
    color: '#F3C33C',
    fontSize: 12,
    marginTop: 10,
  },

  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  badgeText: {
    color: '#43527D',
    fontSize: 12,
    fontWeight: '700',
  },
});