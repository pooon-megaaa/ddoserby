import { useState } from "react";
import { useVpnStatus, useToggleVpn } from "@/hooks/use-network";
import { Sidebar } from "@/components/Sidebar";
import { MapPin, Globe, Shield, Lock, Unlock, Server } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOCATIONS = [
  { id: "us-east", name: "New York, USA", lat: 30, left: "25%" },
  { id: "eu-central", name: "Frankfurt, DE", lat: 30, left: "48%" },
  { id: "asia-east", name: "Tokyo, JP", lat: 35, left: "85%" },
  { id: "uk-london", name: "London, UK", lat: 28, left: "45%" },
];

export default function VpnManager() {
  const { data: status, isLoading } = useVpnStatus();
  const toggleVpn = useToggleVpn();
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0].id);

  const handleToggle = () => {
    toggleVpn.mutate(selectedLocation);
  };

  const currentLocation = LOCATIONS.find(l => l.id === selectedLocation);

  if (isLoading) return <div className="text-primary font-mono p-8">Initializing secure handshake...</div>;

  return (
    <div className="flex min-h-screen bg-background text-foreground font-mono">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 relative overflow-hidden">
        <div className="crt-overlay fixed inset-0 z-50 opacity-20 pointer-events-none" />

        <header className="mb-10 flex justify-between items-end border-b border-primary/20 pb-4">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2 neon-text text-secondary">VPN Manager</h2>
            <p className="text-muted-foreground">Secure Tunneling Protocol v4.0</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${status?.connected ? "bg-primary shadow-[0_0_10px_#00ff88]" : "bg-destructive shadow-[0_0_10px_red]"}`} />
            <span className="font-bold tracking-widest uppercase">
              {status?.connected ? "SECURE CONNECTION" : "UNPROTECTED"}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Visualizer */}
          <div className="lg:col-span-2 cyber-card relative min-h-[500px] bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-90 border-none">
            {/* Overlay to darken map */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,136,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,136,0.1)_1px,transparent_1px)] bg-[length:50px_50px]" />

            <div className="relative z-10 p-8 h-full">
              <div className="absolute top-4 right-4 bg-black/80 border border-primary p-4 rounded backdrop-blur">
                <div className="text-xs text-muted-foreground uppercase mb-1">Assigned IP Address</div>
                <div className="text-xl font-mono text-primary animate-pulse">
                  {status?.connected ? status.ip : "---.---.---.---"}
                </div>
              </div>

              {/* Location markers */}
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc.id)}
                  style={{ top: `${loc.lat}%`, left: loc.left }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 ${
                    selectedLocation === loc.id ? "scale-125 z-20" : "scale-100 z-10 opacity-70"
                  }`}
                >
                  <MapPin 
                    className={`w-8 h-8 ${
                      selectedLocation === loc.id 
                        ? "text-secondary fill-secondary/20 drop-shadow-[0_0_10px_rgba(0,200,255,0.8)]" 
                        : "text-muted-foreground"
                    }`} 
                  />
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/90 border border-border text-xs whitespace-nowrap ${
                    selectedLocation === loc.id ? "block" : "hidden group-hover:block"
                  }`}>
                    {loc.name}
                  </div>
                </button>
              ))}

              {/* Connection Beam Animation */}
              <AnimatePresence>
                {status?.connected && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 border border-secondary/20 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <div className="cyber-card p-6">
              <h3 className="text-lg font-display mb-4 border-b border-border pb-2 text-secondary">Connection Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm uppercase">Encryption</span>
                  <div className="flex items-center gap-2 text-primary">
                    <Shield className="w-4 h-4" />
                    <span className="font-bold">{status?.encrypted ? "AES-256-GCM" : "NONE"}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm uppercase">Protocol</span>
                  <div className="flex items-center gap-2 text-secondary">
                    <Globe className="w-4 h-4" />
                    <span className="font-bold">WireGuard</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm uppercase">Server Load</span>
                  <div className="flex items-center gap-2 text-accent">
                    <Server className="w-4 h-4" />
                    <span className="font-bold">24%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cyber-card p-6">
              <h3 className="text-lg font-display mb-4 border-b border-border pb-2">Target Node</h3>
              <div className="mb-6">
                <div className="text-sm text-muted-foreground mb-1">Selected Location</div>
                <div className="text-xl text-primary font-bold">{currentLocation?.name}</div>
              </div>

              <button
                onClick={handleToggle}
                disabled={toggleVpn.isPending}
                className={`w-full py-6 text-xl font-display font-bold uppercase tracking-widest border transition-all flex flex-col items-center justify-center gap-2 group relative overflow-hidden ${
                  status?.connected
                    ? "bg-destructive/10 border-destructive text-destructive hover:bg-destructive hover:text-white"
                    : "bg-secondary/10 border-secondary text-secondary hover:bg-secondary hover:text-black"
                }`}
              >
                <div className="relative z-10 flex items-center gap-3">
                  {status?.connected ? (
                    <>
                      <Unlock className="w-6 h-6" /> DISCONNECT
                    </>
                  ) : (
                    <>
                      <Lock className="w-6 h-6" /> CONNECT VPN
                    </>
                  )}
                </div>
                {/* Scanline effect on button */}
                <div className="absolute inset-0 bg-white/10 h-[2px] w-full animate-[scan_2s_linear_infinite]" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
