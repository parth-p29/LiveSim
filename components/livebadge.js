import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function LiveBadge() {
  return (
    <LinearGradient
      // An array of color stops for the gradient
      colors={['#FD297B', '#F56095']}
      style={styles.liveBadge}
    >
      <Text style={styles.liveBadgeText}>LIVE</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  liveBadge: {
    // Size and shape

    padding: 9,

    borderRadius: '10%',
    // We use flex/alignItems/justifyContent to center the text,
    // but it’s optional depending on your layout.
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
