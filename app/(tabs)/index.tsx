// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av'; 

// --- ORIGINAL PATH PRESERVED ---
import { useEnvironment } from '../../src/hooks/useEnvironment'; 

const { width } = Dimensions.get('window');

const CYBER_THEME = {
  bg: '#010409', 
  card: '#0d1117',
  cyanGlow: '#00f2fe',
  redGlow: '#ff4444',
  text: '#8b949e',
};

export default function SecurityDashboard() {
  const { data, signature, scanRoom, isBreached, isScanning, resetAuth } = useEnvironment();
  const [displaySignal, setDisplaySignal] = useState('68%'); 
  const soundRef = useRef(null);
  const lastWifiRef = useRef(data.wifi);
  const glitchAnim = useRef(new Animated.Value(0)).current;

  // --- EXPANDED BANK DATA ---
  const transactions = [
    { id: '1', name: 'Rahul Sharma', amount: '₹52,400', date: '12 Apr' },
    { id: '2', name: 'Priya Verma', amount: '₹1,20,500', date: '12 Apr' },
    { id: '3', name: 'Vikram Singh', amount: '₹15,000', date: '11 Apr' },
    { id: '4', name: 'Sneha Gupta', amount: '₹2,10,000', date: '11 Apr' },
    { id: '5', name: 'Anil Kapoor', amount: '₹45,800', date: '10 Apr' },
  ];

  const isLocked = isBreached && signature;
  const currentColor = isLocked ? CYBER_THEME.redGlow : CYBER_THEME.cyanGlow;

  // --- MASKING ENGINE ---
  const maskData = (text) => {
    const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789$#@%";
    return text.split('').map(() => chars.charAt(Math.floor(Math.random() * chars.length))).join('').substring(0, 10);
  };

  // --- 🚨 AGGRESSIVE TERMINAL LOGS 🚨 ---
  useEffect(() => {
    const timestamp = new Date().toLocaleTimeString();
    if (data.wifi !== lastWifiRef.current) {
      console.log(`\n[NODE_UPDATE] 📡 ${timestamp} | DETECTED: ${data.wifi || 'DISCONNECTED'}`);
      lastWifiRef.current = data.wifi;
    }
    if (isLocked) {
      console.log("\n*******************************************");
      console.log(`🚨 [DATA_BREACH] | Time: ${timestamp}`);
      console.log(`STATUS: DNA_MISMATCH | TARGET: ${data.wifi || 'UNKNOWN'}`);
      console.log("*******************************************");
      
      Animated.sequence([
        Animated.timing(glitchAnim, { toValue: 8, duration: 40, useNativeDriver: true }),
        Animated.timing(glitchAnim, { toValue: -8, duration: 40, useNativeDriver: true }),
        Animated.timing(glitchAnim, { toValue: 0, duration: 40, useNativeDriver: true }),
      ]).start();
    }
  }, [data.wifi, isLocked]);

  // --- AUTO-SCAN WATCHDOG (Background Monitoring) ---
  useEffect(() => {
    const watchdog = setInterval(() => {
      if (signature && !isScanning) { scanRoom(); }
    }, 1200); 
    return () => clearInterval(watchdog);
  }, [signature, isScanning]);

  // --- SOUND ALERT ---
  useEffect(() => {
    const toggleSound = async () => {
      try {
        if (isLocked) {
          if (!soundRef.current) {
            const { sound } = await Audio.Sound.createAsync(
              { uri: 'https://www.soundjay.com/buttons/beep-01a.mp3' },
              { shouldPlay: true, isLooping: true, volume: 1.0 }
            );
            soundRef.current = sound;
          }
        } else if (soundRef.current) {
          await soundRef.current.stopAsync();
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }
      } catch (e) { console.log("Sound Error", e); }
    };
    toggleSound();
  }, [isLocked]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.mainHeaderTitle, {textShadowColor: currentColor}]}>AUTH<Text style={{color: currentColor}}>SPHERE</Text></Text>
          <Text style={styles.headerSub}>STRICT DATA MASKING TERMINAL v2.5</Text>
        </View>

        {/* Shield */}
        <Animated.View style={[styles.shieldContainer, { transform: [{ translateX: glitchAnim }] }]}>
          <View style={[styles.shieldRing, { borderColor: currentColor }]}>
            <MaterialCommunityIcons name={isScanning ? "radar" : isLocked ? "shield-alert" : "shield-check"} size={45} color={currentColor} />
            <Text style={[styles.statusText, {color: currentColor}]}>{isScanning ? 'SYNCING' : isLocked ? 'BREACHED' : 'SECURE'}</Text>
          </View>
        </Animated.View>

        {/* --- 🏦 EXTENDED BANK TABLE --- */}
        <View style={styles.bankContainer}>
          <View style={styles.bankHeader}>
            <Text style={styles.bankTitle}>CLIENT_TRANS_LEDGER</Text>
            {isLocked && <Text style={styles.lockBadge}>ENCRYPTED</Text>}
          </View>

          {transactions.map((item) => (
            <View key={item.id} style={[styles.transCard, isLocked && {borderColor: CYBER_THEME.redGlow + '44'}]}>
              <View style={{flex: 1.5}}>
                <Text style={styles.label}>CLIENT</Text>
                <Text style={[styles.value, isLocked && {color: CYBER_THEME.redGlow}]}>
                  {isLocked ? maskData(item.name) : item.name}
                </Text>
              </View>
              <View style={{flex: 1, alignItems: 'flex-end'}}>
                <Text style={styles.label}>AMOUNT</Text>
                <Text style={[styles.value, isLocked && {color: CYBER_THEME.redGlow}]}>
                  {isLocked ? "$xK8#mZ" : item.amount}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* --- 📟 ORIGINAL SYSTEM CARDS (BACK AGAIN) --- */}
        <View style={styles.infoArea}>
          <SecurityCard title="ENV_DNA_HASH" value={isScanning ? 'GENERATING...' : signature || 'NOT_LOCKED'} icon="fingerprint" color={currentColor} />
          <SecurityCard title="CURRENT_NODE" value={isScanning ? 'TRACING...' : data.wifi || 'OFFLINE'} icon="ip-network" color={currentColor} />
          <SecurityCard title="SIGNAL_STRENGTH" value={isScanning ? '--' : displaySignal} icon="waveform" color={currentColor} />
        </View>

        {/* Actions */}
        <View style={styles.actionArea}>
          {!isLocked ? (
            <TouchableOpacity activeOpacity={0.8} style={[styles.mainBtn, {backgroundColor: currentColor}]} onPress={scanRoom}>
              <Text style={styles.mainBtnText}>{isScanning ? 'SYNCING DNA...' : 'VALIDATE OFFICE DNA'}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.lockedBtn}>
              <Text style={styles.lockedBtnText}>INTERFACE_LOCKED</Text>
            </View>
          )}
          
          <TouchableOpacity onPress={resetAuth} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>ADMIN: PURGE MASTER SIGNATURE</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const SecurityCard = ({ title, value, icon, color }) => (
  <View style={[styles.card, { borderColor: color + '22' }]}>
    <MaterialCommunityIcons name={icon} size={18} color={color} />
    <View style={{marginLeft: 12}}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={[styles.cardValue, {color: color}]} numberOfLines={1}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg },
  scrollContent: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: 25 },
  header: { alignItems: 'center', marginBottom: 25 },
  mainHeaderTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 2 },
  headerSub: { color: CYBER_THEME.text, fontSize: 8, letterSpacing: 2 },
  shieldContainer: { alignItems: 'center', marginBottom: 25 },
  shieldRing: { width: 110, height: 110, borderRadius: 55, borderWidth: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  statusText: { fontSize: 8, fontWeight: 'bold', marginTop: 4, letterSpacing: 1 },
  bankContainer: { width: '100%', backgroundColor: CYBER_THEME.card, borderRadius: 12, padding: 18, borderWidth: 1, borderColor: '#333', marginBottom: 20 },
  bankHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#222', paddingBottom: 8 },
  bankTitle: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  lockBadge: { color: '#ff4444', fontSize: 8, fontWeight: 'bold' },
  transCard: { flexDirection: 'row', backgroundColor: '#0d1117', padding: 12, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#222' },
  label: { color: '#586069', fontSize: 7, fontWeight: 'bold', marginBottom: 2 },
  value: { color: '#fff', fontSize: 13, fontWeight: 'bold', fontFamily: 'monospace' },
  infoArea: { width: '100%', gap: 10, marginBottom: 25 },
  card: { backgroundColor: CYBER_THEME.card, padding: 15, borderRadius: 10, borderWidth: 1, flexDirection: 'row', alignItems: 'center' },
  cardTitle: { color: CYBER_THEME.text, fontSize: 8, fontWeight: 'bold' },
  cardValue: { fontSize: 12, fontWeight: 'bold', fontFamily: 'monospace' },
  actionArea: { width: '100%' },
  mainBtn: { paddingVertical: 18, borderRadius: 10, alignItems: 'center' },
  mainBtnText: { color: '#000', fontWeight: '900', fontSize: 12 },
  lockedBtn: { paddingVertical: 18, borderRadius: 10, alignItems: 'center', backgroundColor: '#1a1a1a', borderWidth: 1, borderColor: '#444' },
  lockedBtnText: { color: '#444', fontWeight: '900', fontSize: 12 },
  resetBtn: { marginTop: 15, padding: 10, alignItems: 'center' },
  resetBtnText: { color: CYBER_THEME.text, fontSize: 9, fontWeight: 'bold' }
});