// @ts-nocheck
import { useState, useEffect } from 'react';
import * as Network from 'expo-network';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useEnvironment = () => {
  const [signature, setSignature] = useState(null);
  const [data, setData] = useState({ wifi: 'Initializing...', signal: 'N/A' });
  const [isBreached, setIsBreached] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [breachLogs, setBreachLogs] = useState([]);

  // Discord Webhook (Optional: Presentation ke liye yahan URL daal sakte ho)
  const DISCORD_WEBHOOK_URL = 'YOUR_DISCORD_WEBHOOK_URL_HERE';

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const savedSig = await AsyncStorage.getItem('room_sig');
      const savedLogs = await AsyncStorage.getItem('breach_logs');
      if (savedSig) setSignature(savedSig);
      if (savedLogs) setBreachLogs(JSON.parse(savedLogs) || []);
    } catch (e) {
      console.error("Error loading stored data", e);
    }
  };

  const createBreachLog = async (reason) => {
    const newLog = {
      id: Date.now().toString(),
      time: new Date().toLocaleTimeString(),
      reason: reason,
    };

    const updatedLogs = [newLog, ...breachLogs];
    setBreachLogs(updatedLogs);
    await AsyncStorage.setItem('breach_logs', JSON.stringify(updatedLogs));

    // Remote Sync
    try {
      if (DISCORD_WEBHOOK_URL !== 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        await fetch(DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: "🚨 **ADMIN ALERT: ENVIRONMENTAL DNA MISMATCH**",
            embeds: [{
              title: "AuthSphere Breach Detected",
              color: 16711680,
              fields: [
                { name: "Reason", value: reason, inline: true },
                { name: "Timestamp", value: newLog.time, inline: true }
              ],
              footer: { text: "Device: Nexus-Alpha-Secure" }
            }]
          })
        });
      }
    } catch (e) {
      console.log("Remote logging skipped (Network/URL issue).");
    }
  };

  const scanRoom = async () => {
    try {
      setIsScanning(true);
      // Scan delay for professional presentation feel
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 1. Fetch Network Information (Privacy-First: No Location used)
      const netState = await Network.getNetworkStateAsync();
      const ipAddress = await Network.getIpAddressAsync();
      
      const details = netState.details || {};
      const gateway = details.gateway || "NO_GATEWAY"; 
      const currentType = netState.type ? netState.type.toLowerCase() : 'unknown';
      
      // 2. Signal Fingerprinting (Sensitive Thresholding)
      // Dividing by 10 creates specific 'Zones' (0-10, 11-20, etc.)
      const strength = details.strength || 0;
      const strengthZone = Math.floor(strength / 10); 

      // 3. MASTER DNA HASH (Triple-Shield Logic)
      // Combo of: Network Type + Local IP + Router Gateway + Signal Zone
      const currentScanHash = `DNA-${currentType}-${ipAddress}-${gateway}-${strengthZone}`;
      
      console.log("DEBUG: Current DNA ->", currentScanHash);

      const masterSig = await AsyncStorage.getItem('room_sig');

      if (masterSig) {
        // STRICT COMPARISON
        if (masterSig !== currentScanHash) {
          setIsBreached(true);
          
          let reason = "ENV_MISMATCH";
          const masterParts = masterSig.split('-');
          
          if (masterParts[1] !== currentType) {
            reason = "NETWORK_TYPE_HANDOVER";
          } else if (masterParts[2] !== ipAddress || masterParts[3] !== gateway) {
            reason = "UNAUTHORIZED_NETWORK_ROUTING";
          } else {
            reason = "SIGNAL_PERIMETER_BREACH";
          }
          
          await createBreachLog(reason);
        } else {
          setIsBreached(false);
        }
      } else {
        // Initial setup: Lock the DNA signature
        await AsyncStorage.setItem('room_sig', currentScanHash);
        setSignature(currentScanHash);
        setIsBreached(false);
      }

      setData({ 
        wifi: currentType === 'wifi' ? `IP: ${ipAddress.slice(-7)}` : "CELLULAR_DATA", 
        signal: `${strength}% (Zone: ${strengthZone})` 
      });

      setIsScanning(false);
    } catch (e) {
      console.error("Scanning Process Error:", e);
      setIsScanning(false);
    }
  };

  const resetAuth = async () => {
    await AsyncStorage.removeItem('room_sig');
    setSignature(null);
    setIsBreached(false);
  };

  return { signature, data, scanRoom, isBreached, isScanning, resetAuth, breachLogs };
};