import { useState, useEffect } from "react";
import { useStresserStatus, useToggleStresser } from "@/hooks/use-network";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Play, Square, Activity, Wifi, ShieldAlert } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { StatusCard } from "@/components/StatusCard";

const METHOD_OPTIONS = ["TCP", "UDP", "HTTP"] as const;

export default function Stresser() {
  const { data: status } = useStresserStatus();
  const toggleStresser = useToggleStresser();
  
  const [target, setTarget] = useState("");
  const [method, setMethod] = useState<"TCP" | "UDP" | "HTTP">("TCP");
  const [chartData, setChartData] = useState<any[]>([]);

  // Simulate real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prev => {
        const now = new Date();
        const timeStr = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
        const baseTraffic = status?.active ? 500 : 50;
        const newPoint = {
          time: timeStr,
          traffic: Math.floor(baseTraffic + Math.random() * 200),
        };
        const newData = [...prev, newPoint];
        if (newData.length > 20) newData.shift();
        return newData;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [status?.active]);

  useEffect(() => {
    if (status?.target) setTarget(status.target);
  }, [status?.target]);

  const handleToggle = () => {
    if (!target) return;
    toggleStresser.mutate({ target, method });
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-mono">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 relative">
        <div className="crt-overlay fixed inset-0 z-50 opacity-20 pointer-events-none" />
        
        <header className="mb-10">
          <h2 className="text-3xl font-display font-bold mb-2 neon-text">Traffic Stresser</h2>
          <p className="text-muted-foreground">Network Load Testing & Packet Injection Module</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <StatusCard 
            title="Current Status" 
            value={status?.active ? "ATTACKING" : "IDLE"} 
            variant={status?.active ? "danger" : "default"}
            icon={<Activity className="w-8 h-8" />}
          />
          <StatusCard 
            title="Packets Sent" 
            value={status?.packetsSent.toLocaleString() || "0"} 
            label="Total since session start"
            icon={<Wifi className="w-8 h-8" />}
          />
          <StatusCard 
            title="Bandwidth" 
            value={`${status?.bandwidth || 0} Mbps`}
            label="Current throughput"
            icon={<ShieldAlert className="w-8 h-8" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls */}
          <div className="cyber-card p-6 lg:col-span-1 h-fit">
            <h3 className="text-xl font-display mb-6 border-b border-border pb-2">Configuration</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-primary mb-2 uppercase tracking-wider">Target IP / Host</label>
                <input 
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="192.168.1.1" 
                  disabled={status?.active}
                  className="w-full cyber-input"
                />
              </div>

              <div>
                <label className="block text-sm text-primary mb-2 uppercase tracking-wider">Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {METHOD_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setMethod(opt)}
                      disabled={status?.active}
                      className={`py-2 border text-sm font-bold transition-all ${
                        method === opt 
                          ? "bg-primary text-black border-primary" 
                          : "bg-transparent text-muted-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleToggle}
                  disabled={toggleStresser.isPending || !target}
                  className={`w-full py-4 text-lg font-display font-bold uppercase tracking-widest border transition-all flex items-center justify-center gap-3 ${
                    status?.active
                      ? "bg-destructive/10 border-destructive text-destructive hover:bg-destructive hover:text-white shadow-[0_0_15px_rgba(255,0,0,0.4)]"
                      : "bg-primary/10 border-primary text-primary hover:bg-primary hover:text-black shadow-[0_0_15px_rgba(0,255,136,0.4)]"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {status?.active ? (
                    <>
                      <Square className="w-5 h-5 fill-current" /> STOP ATTACK
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-current" /> START ATTACK
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Graph */}
          <div className="cyber-card p-6 lg:col-span-2 min-h-[400px]">
            <h3 className="text-xl font-display mb-6 flex justify-between items-center">
              <span>Network Traffic</span>
              <span className="text-xs font-mono text-muted-foreground animate-pulse">LIVE MONITORING</span>
            </h3>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#666" 
                    tick={{fill: '#666', fontSize: 10, fontFamily: 'monospace'}}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#666" 
                    tick={{fill: '#666', fontSize: 10, fontFamily: 'monospace'}}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #00ff88', fontFamily: 'monospace' }}
                    itemStyle={{ color: '#00ff88' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="traffic" 
                    stroke="#00ff88" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#trafficGradient)" 
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
