import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { useEnvironment } from '../../src/hooks/useEnvironment';

export default function HomeScreen() {
  const { signature, data, scanRoom, isBreached, resetAuth } = useEnvironment();
  const [isScanning, setIsScanning] = useState(false);

  // Floating Animation logic
  const offset = useSharedValue(15);
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateY: withRepeat(withTiming(-offset.value, { duration: 2500 }), -1, true) }],
  }));

  const handleScan = () => {
    setIsScanning(true);
    // 2 second ka delay scanning feel dene ke liye
    setTimeout(() => {
      scanRoom();
      setIsScanning(false);
    }, 2000);
  };

  return (
    <View style={[styles.container, isBreached && styles.breachedBg]}>
      
      {/* Dynamic Header: Color changes on breach */}
      <Text style={[styles.header, isBreached && { color: '#ff4444' }]}>
        {isBreached ? "BREACH DETECTED" : "AUTHSPHERE 🛡️"}
      </Text>

      {/* Security Alert Box: Sirf tab dikhega jab breach ho */}
      {isBreached && (
        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>🚨 SECURITY ALERT</Text>
          <Text style={styles.warningText}>Environment signature mismatch. Access denied for this zone.</Text>
        </View>
      )}

      {/* Floating Sphere: Green if Secured, Blue if Ready, Red if Breached */}
      <Animated.View style={[
        styles.sphere, 
        animatedStyles, 
        { 
          borderColor: isBreached ? '#ff4444' : (signature ? '#00ff88' : '#00f2fe'),
          shadowColor: isBreached ? '#ff4444' : (signature ? '#00ff88' : '#00f2fe')
        }
      ]}>
        {isScanning ? (
          <ActivityIndicator size="large" color={isBreached ? "#ff4444" : "#00f2fe"} />
        ) : (
          <Text style={[styles.sphereText, isBreached && { color: '#ff4444' }]}>
            {isBreached ? "UNAUTHORIZED" : (signature ? "ROOM SECURED" : "READY")}
          </Text>
        )}
      </Animated.View>

      {/* Data Monitor Box */}
      <View style={styles.dataBox}>
        <Text style={styles.dataLabel}>📡 WIFI STATE: <Text style={styles.value}>{data.wifi}</Text></Text>
        <Text style={styles.dataLabel}>🔑 MASTER SIG: <Text style={styles.value}>{signature || "NOT REGISTERED"}</Text></Text>
      </View>

      {/* Main Action Button */}
      <TouchableOpacity 
        style={[styles.btn, isBreached ? styles.btnDanger : (signature ? styles.btnSuccess : styles.btnNormal)]} 
        onPress={handleScan} 
        disabled={isScanning}
      >
        <Text style={styles.btnText}>
          {isScanning ? "SCANNING ENVIRONMENT..." : (isBreached ? "RE-ATTEMPT SCAN" : "AUTHENTICATE ROOM")}
        </Text>
      </TouchableOpacity>

      {/* Reset Master Key - Demo ke liye zaroori hai */}
      {signature && (
        <TouchableOpacity onPress={resetAuth} style={styles.resetContainer}>
          <Text style={styles.resetText}>Reset Master Environment Key</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center', padding: 20 },
  breachedBg: { backgroundColor: '#0f0202' }, // Dark Red tint on breach
  header: { color: '#00f2fe', fontSize: 28, fontWeight: 'bold', letterSpacing: 4, marginBottom: 30, textAlign: 'center' },
  
  warningBox: { backgroundColor: 'rgba(255, 68, 68, 0.1)', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#ff4444', marginBottom: 25, width: '100%' },
  warningTitle: { color: '#ff4444', fontWeight: 'bold', textAlign: 'center', fontSize: 16 },
  warningText: { color: '#94a3b8', fontSize: 12, textAlign: 'center', marginTop: 5 },

  sphere: { width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(255, 255, 255, 0.02)', borderWidth: 2, justifyContent: 'center', alignItems: 'center', shadowRadius: 20, shadowOpacity: 0.5, marginBottom: 40 },
  sphereText: { color: '#fff', fontWeight: 'bold', letterSpacing: 1 },

  dataBox: { width: '100%', padding: 20, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 15, marginBottom: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  dataLabel: { color: '#94a3b8', fontSize: 12, marginBottom: 6 },
  value: { color: '#fff', fontWeight: '600' },

  btn: { width: '100%', padding: 20, borderRadius: 12, shadowRadius: 10, shadowOpacity: 0.3 },
  btnNormal: { backgroundColor: '#00f2fe' },
  btnSuccess: { backgroundColor: '#00ff88' },
  btnDanger: { backgroundColor: '#ff4444' },
  btnText: { textAlign: 'center', color: '#020617', fontWeight: 'bold', fontSize: 15, letterSpacing: 1 },

  resetContainer: { marginTop: 25 },
  resetText: { color: '#475569', textDecorationLine: 'underline', fontSize: 13 }
});