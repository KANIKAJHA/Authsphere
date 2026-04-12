import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartPulse, Activity, Eye, Thermometer, AlertTriangle, 
  CheckCircle2, Wind, Database, Pill, Zap, 
  FileHeart, TrendingUp, Users, Droplets, Network, 
  Stethoscope, ShieldCheck, ClipboardList, Globe, 
  ChevronRight, BarChart3, Target 
} from 'lucide-react';
import { MatrixRain } from './components/MatrixRain';

export default function App() {
  // Logic aur State wahi hai jo pehle tha
  const [isStable, setIsStable] = useState(true);
  const [monitoring, setMonitoring] = useState(true);
  const [stabilityScore, setStabilityScore] = useState(94);
  const [avgHeartRate, setAvgHeartRate] = useState(72);
  const [wardOccupancy, setWardOccupancy] = useState(85);

  useEffect(() => {
    const interval = setInterval(() => {
      setStabilityScore(Math.floor(Math.random() * 10) + 90);
      setAvgHeartRate(Math.floor(Math.random() * 15) + 70);
      setWardOccupancy(Math.floor(Math.random() * 5) + 80);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="size-full overflow-x-hidden bg-[#020202] text-slate-200 selection:bg-[#00f2fe]/30" style={{ fontFamily: 'Inter, sans-serif' }}>
      <MatrixRain />

      {/* Futuristic Overlay Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[#00f2fe]/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-[#00f2fe]/5 blur-[120px] rounded-full" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 px-4 py-8 max-w-2xl mx-auto space-y-6">
        
        {/* Header Upgrade */}
        <header className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#00f2fe]/10 rounded-xl border border-[#00f2fe]/20 shadow-[0_0_15px_rgba(0,242,254,0.2)]">
              <HeartPulse className="w-6 h-6 text-[#00f2fe]" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white font-mono">WARD-MONITOR <span className="text-[#00f2fe]">v4.0</span></h1>
              <p className="text-[10px] text-[#00f2fe]/60 font-mono tracking-widest">SYSTEM // ENCRYPTED_LINK_ESTABLISHED</p>
            </div>
          </div>
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold tracking-widest ${isStable ? 'border-[#00f2fe]/40 text-[#00f2fe] bg-[#00f2fe]/5' : 'border-red-500/40 text-red-500 bg-red-500/5'}`}>
            {isStable ? '• OPTIMAL' : '• ALERT'}
          </div>
        </header>

        {/* Central Dashboard Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Stability Card (Left) */}
          <div className="group relative p-6 bg-gradient-to-br from-white/[0.05] to-transparent border border-white/[0.1] rounded-3xl overflow-hidden transition-all hover:border-[#00f2fe]/40">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <ShieldCheck className="w-8 h-8 text-[#00f2fe]" />
            </div>
            
            <h3 className="text-xs font-bold text-white/50 mb-6 font-mono uppercase tracking-widest">Stability Index</h3>
            
            <div className="flex items-end gap-2">
              <span className="text-6xl font-black text-white leading-none tracking-tighter">{stabilityScore}</span>
              <span className="text-xl font-bold text-[#00f2fe] mb-1">%</span>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
                  <span>Oxygen (O2)</span>
                  <span className="text-[#00f2fe]">98%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '98%' }} className="h-full bg-gradient-to-r from-[#00f2fe] to-cyan-400 shadow-[0_0_10px_#00f2fe]" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
                  <span>Hydration</span>
                  <span className="text-[#00f2fe]">82%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '82%' }} className="h-full bg-gradient-to-r from-[#00f2fe] to-cyan-400 shadow-[0_0_10px_#00f2fe]" />
                </div>
              </div>
            </div>
          </div>

          {/* Activity Visualizer (Right) */}
          <div className="relative p-6 bg-white/[0.02] border border-white/[0.05] rounded-3xl flex flex-col items-center justify-center min-h-[250px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.08),transparent_70%)]" />
            
            {/* Animated Ring */}
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 rounded-full border-2 border-dashed border-[#00f2fe]/30" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-10 h-10 text-[#00f2fe] animate-pulse" />
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-[10px] font-mono text-[#00f2fe] tracking-[0.3em] uppercase">Vitals Engine</p>
              <p className="text-white/40 text-[9px] mt-1 font-mono tracking-tighter">SCANNING_ACTIVE_CHANNELS...</p>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-3 gap-4">
          {[
            { icon: Users, val: `${wardOccupancy}%`, label: 'Capacity' },
            { icon: Thermometer, val: '24°C', label: 'Temp' },
            { icon: Zap, val: '12ms', label: 'Latency' }
          ].map((stat, i) => (
            <div key={i} className="p-4 bg-white/[0.03] border border-white/[0.05] rounded-2xl text-center hover:bg-white/[0.06] transition-colors">
              <stat.icon className="w-4 h-4 text-[#00f2fe] mx-auto mb-2 opacity-70" />
              <div className="text-lg font-bold text-white font-mono">{stat.val}</div>
              <div className="text-[8px] uppercase tracking-widest text-white/30 font-bold">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Live Logs Upgrade */}
        <section className="bg-white/[0.02] border border-white/[0.05] rounded-3xl overflow-hidden">
          <div className="p-5 border-b border-white/[0.05] flex justify-between items-center bg-white/[0.01]">
            <h3 className="text-[11px] font-black tracking-[0.2em] text-white/70 uppercase flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#00f2fe]" /> Live Telemetry
            </h3>
            <span className="flex h-2 w-2 rounded-full bg-[#00f2fe] animate-ping" />
          </div>
          <div className="p-2">
            {[
              { label: 'Patient A-12 (Heart Rate)', status: 'STABLE', time: '12s ago' },
              { label: 'Ward Air Quality', status: 'OPTIMAL', time: '45s ago' },
              { label: 'IV Drip Sensor (Bed 04)', status: 'ACTIVE', time: '1m ago' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/[0.03] rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#00f2fe]/30">
                    <CheckCircle2 className="w-4 h-4 text-[#00f2fe]/60 group-hover:text-[#00f2fe]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white/80">{item.label}</div>
                    <div className="text-[10px] text-white/30 font-mono uppercase">{item.time}</div>
                  </div>
                </div>
                <div className="text-[9px] px-2 py-0.5 rounded border border-[#00f2fe]/20 text-[#00f2fe] font-mono group-hover:bg-[#00f2fe] group-hover:text-black transition-colors">
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}