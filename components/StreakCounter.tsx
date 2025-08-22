import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStreakData } from '../lib/fireUp';

export default function StreakCounter() {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const refreshStreak = async () => {
      const data = await getStreakData();
      setStreak(data.currentStreak);
    };

    refreshStreak();

    // Note: The window event listeners from the web version are not applicable in React Native.
    // To keep the streak updated across the app, you would typically use a state management library (like Redux or Zustand)
    // or React Context to provide the streak data to all components that need it.
    // For now, this component will fetch the streak data when it mounts.
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>JourIn: Journal Your Way to Impact 🔥 {streak}</Text>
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