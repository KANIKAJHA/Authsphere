import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const COLUMN_SIZE = 15; // Figma ke hisaab se spacing
const columns = Math.floor(width / COLUMN_SIZE);

export const MatrixRain = () => {
  // Mobile compatible drop logic
  const [drops, setDrops] = useState(new Array(columns).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setDrops((prevDrops) =>
        prevDrops.map((drop) => {
          // Agar drop screen ke niche chala jaye toh reset kar do
          return drop * 20 > height ? 0 : drop + 1;
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {drops.map((dropValue, i) => (
        <View key={i} style={styles.column}>
          <Text style={[styles.matrixText, { top: dropValue * 20 }]}>
            {/* Random Katakana/Matrix characters */}
            {String.fromCharCode(0x30A0 + Math.random() * 96)}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
    flexDirection: 'row',
  },
  column: {
    width: COLUMN_SIZE,
    alignItems: 'center',
  },
  matrixText: {
    color: '#00f2fe', // Tera Figma Cyan color
    fontSize: 14,
    fontFamily: 'monospace',
    position: 'absolute',
    textShadowColor: '#00f2fe',
    textShadowRadius: 8,
  },
});