import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StreakCounterProps {
  currentStreak: number;
}

export default function StreakCounter({ currentStreak }: StreakCounterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>JourIn: Journal Your Way to Impact 🔥 {currentStreak}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F9FAFB',
    textAlign: 'center',
  },
});