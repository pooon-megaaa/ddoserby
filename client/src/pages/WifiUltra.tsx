import { useWifiStats, useOptimizeWifi } from "@/hooks/use-network";
import { Sidebar } from "@/components/Sidebar";
import { Wifi, Signal, Radio, Zap, CheckCircle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";

export default function WifiUltra() {
  const { data: stats } = useWifiStats();
  const optimize = useOptimizeWifi();

  const handleOptimize = () => {
    optimize.mutate();
  };

  const signalColor = (stats?.signalStrength || 0) > 80 ? "#00ff88" : (stats?.signalStrength || 0) > 50 ? "#00ccff" : "#ff0055";

  // Mock data for channel congestion
  const channelData = [
    { name: 'Ch 1', value: 45, color: '#333' },
    { name: 'Ch 6', value: 80, color: '#333' },
    { name: 'Ch 11', value: 30, color: '#333' },
    { name: `My Net (Ch ${stats?.channel || 1})`, value: 20, color: '#00ff88' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground font-mono">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 relative">
        <div className="crt-overlay fixed inset-0 z-50 opacity-20 pointer-events-none" />

        <header className="mb-10 border-b border-accent/20 pb-4">
          <h2 className="text-3xl font-display font-bold mb-2 neon-text text-accent">WiFi Ultra</h2>
          <p className="text-muted-foreground">Signal Analysis & Channel Optimization</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Signal Gauge */}
          <div className="cyber-card p-6 lg:col-span-1 flex flex-col items-center justify-center min-h-[300px]">
            <h3 className="text-lg font-display mb-6 self-start text-accent">Signal Strength</h3>
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Circular Gauge Visualization */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="88" fill="none" stroke="#222" strokeWidth="12" />
                <circle 
                  cx="96" cy="96" r="88" fill="none" stroke={signalColor} strokeWidth="12" 
                  strokeDasharray={`${(stats?.signalStrength || 0) * 5.5} 1000`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="text-center z-10">
                <div className="text-4xl font-bold font-display" style={{ color: signalColor }}>
                  {stats?.signalStrength}%
                </div>
                <div className="text-xs text-muted-foreground mt-1">QUALITY</div>
              </div>
            </div>
          </div>

          {/* Network Details */}
          <div className="cyber-card p-6 lg:col-span-2">
            <h3 className="text-lg font-display mb-6 text-accent">Spectrum Analysis</h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={channelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {channelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #ff00ff' }}
                    itemStyle={{ color: '#ff00ff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 text-center">
              <div className="bg-black/40 p-3 border border-border">
                <div className="text-xs text-muted-foreground mb-1">CURRENT CHANNEL</div>
                <div className="text-xl text-primary font-bold">{stats?.channel}</div>
              </div>
              <div className="bg-black/40 p-3 border border-border">
                <div className="text-xs text-muted-foreground mb-1">NOISE LEVEL</div>
                <div className="text-xl text-destructive font-bold">-{stats?.noise} dBm</div>
              </div>
              <div className="bg-black/40 p-3 border border-border">
                <div className="text-xs text-muted-foreground mb-1">SSID</div>
                <div className="text-xl text-accent font-bold truncate">{stats?.ssid}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="cyber-card p-6 lg:col-span-1 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-display mb-4 text-accent">Optimization</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Scanning neighboring networks for interference can improve throughput by up to 40%.
              </p>
            </div>

            <button
              onClick={handleOptimize}
              disabled={optimize.isPending}
              className={`w-full py-8 text-lg font-display font-bold uppercase border transition-all group relative overflow-hidden ${
                stats?.isOptimized
                  ? "border-primary text-primary bg-primary/5 cursor-default"
                  : "border-accent text-accent hover:bg-accent hover:text-black"
              }`}
            >
              {optimize.isPending ? (
                <div className="flex items-center justify-center gap-2 animate-pulse">
                  <Radio className="w-6 h-6 animate-spin" /> SCANNING...
                </div>
              ) : stats?.isOptimized ? (
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-6 h-6" /> OPTIMIZED
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Zap className="w-6 h-6" /> AUTO OPTIMIZE
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Decorational Elements */}
        <div className="mt-8 grid grid-cols-4 gap-4 opacity-30">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
          ))}
        </div>
      </main>
    </div>
  );
}
