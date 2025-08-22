// journative/components/Header.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StreakCounter from './StreakCounter';

const Header = () => {
  return (
    <View style={styles.container}>
      <StreakCounter />
      <Text style={styles.paragraph}>
        Transform your personal reflections into powerful, shareable insights for your professional network.
        Reflect, refine, and connect with your community.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: 500,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 32, // Approximating space-y-8
  },
  paragraph: {
    marginTop: 16, // A bit of space between streak and paragraph
    fontSize: 18,
    color: '#D1D5DB', // text-gray-300
    textAlign: 'center',
  },
});

export default Header;
