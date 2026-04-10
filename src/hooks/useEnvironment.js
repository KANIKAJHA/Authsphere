import * as Network from 'expo-network';
import { useState } from 'react';

export const useEnvironment = () => {
  const [signature, setSignature] = useState(null);
  const [data, setData] = useState({ wifi: 'Not Scanned', signal: '---' });

  const scanRoom = async () => {
    const netState = await Network.getNetworkStateAsync();
    const wifiStatus = netState.isConnected ? "SIGNAL_STABLE_ACTIVE" : "NO_NETWORK";

    // Room Signature logic
    const randomHash = Math.random().toString(36).substring(2, 10).toUpperCase();
    const mockSignature = `ROOM-SIG-${randomHash}`;

    setSignature(mockSignature);
    setData({
      wifi: wifiStatus,
      signal: "75 dBm"
    });
  };

  return { signature, data, scanRoom };
};