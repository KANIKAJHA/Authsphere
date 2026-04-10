import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { useEnvironment } from '../../src/hooks/useEnvironment'; // Path update kiya hai (../../)

export default function HomeScreen() {
  const { signature, data, scanRoom } = useEnvironment();
  const [isScanning, setIsScanning] = useState(false);

  const offset = useSharedValue(15);
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateY: withRepeat(withTiming(-offset.value, { duration: 2500 }), -1, true) }],
  }));

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      scanRoom();
      setIsScanning(false);
    }, 2000); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>AUTHSPHERE 🛡️</Text>
      
      <Animated.View style={[styles.sphere, animatedStyles]}>
        {isScanning ? (
          <ActivityIndicator size="large" color="#00f2fe" />
        ) : (
          <Text style={styles.sphereText}>{signature ? "ROOM SECURED" : "READY"}</Text>
        )}
      </Animated.View>

      <View style={styles.dataBox}>
        <Text style={styles.dataLabel}>📡 WIFI STATE: <Text style={styles.value}>{data.wifi}</Text></Text>
        <Text style={styles.dataLabel}>🔑 SIGNATURE: <Text style={styles.value}>{signature || "--------"}</Text></Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleScan} disabled={isScanning}>
        <Text style={styles.btnText}>{isScanning ? "SCANNING SPACE..." : "AUTHENTICATE ROOM"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center', padding: 20 },
  header: { color: '#00f2fe', fontSize: 30, fontWeight: 'bold', letterSpacing: 4, marginBottom: 40 },
  sphere: { width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(0, 242, 254, 0.05)', borderWidth: 1, borderColor: '#00f2fe', justifyContent: 'center', alignItems: 'center', shadowColor: '#00f2fe', shadowRadius: 15, marginBottom: 40 },
  sphereText: { color: '#fff', fontWeight: 'bold' },
  dataBox: { width: '100%', padding: 20, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 12, marginBottom: 40 },
  dataLabel: { color: '#94a3b8', fontSize: 13, marginBottom: 5 },
  value: { color: '#00f2fe', fontWeight: 'bold' },
  btn: { backgroundColor: '#00f2fe', width: '100%', padding: 18, borderRadius: 10 },
  btnText: { textAlign: 'center', color: '#020617', fontWeight: 'bold' }
});