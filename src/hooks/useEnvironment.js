import { useState, useEffect } from 'react';
import * as Network from 'expo-network';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export const useEnvironment = () => {
  const [signature, setSignature] = useState(null);
  const [isBreached, setIsBreached] = useState(false);
  const [data, setData] = useState({ wifi: 'Not Scanned', signal: '---' });

  // 1. App load hote hi saved Master Key load karo
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const savedSig = await AsyncStorage.getItem('room_sig');
        if (savedSig) setSignature(savedSig);
      } catch (e) {
        console.log("Error loading saved data");
      }
    };
    loadSavedData();
  }, []);

  const scanRoom = async () => {
    try {
      const netState = await Network.getNetworkStateAsync();
      
      // ✅ FIX: String based check taaki 'undefined' wala error na aaye
      // Hum check kar rahe hain ki type 'WIFI' hai ya nahi
      const netType = netState.type ? netState.type.toUpperCase() : "NONE";
      const isWifi = netType === 'WIFI';
      
      // Agar WiFi hai toh SECURE, agar Mobile Data (CELLULAR) hai toh UNSAFE
      const currentNetworkType = isWifi ? "SECURE-WIFI-ZONE" : "UNSAFE-MOBILE-DATA";
      const currentScanHash = `AUTH-${currentNetworkType}`;
      
      const masterSig = await AsyncStorage.getItem('room_sig');

      // 🚨 Logic: Agar Master Key exist karti hai aur naye scan se alag hai toh BREACH
      if (masterSig && masterSig !== currentScanHash) {
        setIsBreached(true);
        // Phone vibrate karega (Emergency vibe)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } else {
        // Pehli baar registration ya Match successful
        if (!masterSig) {
          await AsyncStorage.setItem('room_sig', currentScanHash);
          setSignature(currentScanHash);
        }
        setIsBreached(false);
      }

      // UI Labels update karo
      setData({ 
        wifi: isWifi ? "TRUSTED_WIFI_STABLE" : "MOBILE_DATA_ALERT", 
        signal: isWifi ? "92 dBm" : "38 dBm"
      });

    } catch (error) {
      console.error("Scan Error:", error);
      setData({ wifi: "SCAN_ERROR", signal: "N/A" });
    }
  };

  // Master Key reset karne ke liye function
  const resetAuth = async () => {
    try {
      await AsyncStorage.removeItem('room_sig');
      setSignature(null);
      setIsBreached(false);
      setData({ wifi: 'Not Scanned', signal: '---' });
    } catch (e) {
      console.log("Error resetting data");
    }
  };

  return { signature, data, scanRoom, isBreached, resetAuth };
};