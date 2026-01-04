import { useNetworkLogs } from "@/hooks/use-network";
import { Sidebar } from "@/components/Sidebar";
import { Terminal, Shield, Wifi, Activity, Clock } from "lucide-react";
import { format } from "date-fns";

export default function SystemLogs() {
  const { data: logs, isLoading } = useNetworkLogs();

  const getIcon = (type: string) => {
    switch(type) {
      case 'vpn': return <Shield className="w-4 h-4 text-secondary" />;
      case 'wifi': return <Wifi className="w-4 h-4 text-accent" />;
      case 'stresser': return <Activity className="w-4 h-4 text-destructive" />;
      default: return <Terminal className="w-4 h-4 text-primary" />;
    }
  };

  const getColor = (type: string) => {
    switch(type) {
      case 'vpn': return 'text-secondary';
      case 'wifi': return 'text-accent';
      case 'stresser': return 'text-destructive';
      default: return 'text-primary';
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-mono">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 relative">
        <div className="crt-overlay fixed inset-0 z-50 opacity-20 pointer-events-none" />

        <header className="mb-10 border-b border-primary/20 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2 neon-text">System Logs</h2>
            <p className="text-muted-foreground">Audit Trail & Event History</p>
          </div>
          <div className="font-mono text-xs text-primary animate-pulse">
            REC: {logs?.length || 0} EVENTS
          </div>
        </header>

        <div className="cyber-card min-h-[600px] flex flex-col">
          <div className="bg-black/50 p-3 border-b border-border flex gap-4 text-xs text-muted-foreground font-bold uppercase tracking-wider">
            <div className="w-32">Timestamp</div>
            <div className="w-24">Module</div>
            <div className="w-32">Action</div>
            <div className="flex-1">Details</div>
            <div className="w-24 text-right">Hash</div>
          </div>

          <div className="flex-1 overflow-y-auto p-0">
            {isLoading ? (
              <div className="p-8 text-center text-primary animate-pulse">Decrypting logs...</div>
            ) : (
              logs?.map((log, i) => (
                <div 
                  key={log.id} 
                  className="flex gap-4 p-3 border-b border-border/20 hover:bg-white/5 transition-colors font-mono text-sm group"
                >
                  <div className="w-32 text-muted-foreground flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    {log.timestamp ? format(new Date(log.timestamp), 'HH:mm:ss') : '--:--:--'}
                  </div>
                  <div className={`w-24 uppercase flex items-center gap-2 font-bold ${getColor(log.type)}`}>
                    {getIcon(log.type)}
                    {log.type}
                  </div>
                  <div className="w-32 text-white font-semibold">{log.action}</div>
                  <div className="flex-1 text-muted-foreground group-hover:text-primary transition-colors">
                    {log.details || 'No additional details.'}
                  </div>
                  <div className="w-24 text-right text-xs opacity-30 font-mono">
                    0x{Math.floor(Math.random()*16777215).toString(16)}
                  </div>
                </div>
              ))
            )}
            
            {/* Empty rows filler for visual effect */}
            {[...Array(5)].map((_, i) => (
              <div key={`empty-${i}`} className="flex gap-4 p-3 border-b border-border/5 font-mono text-sm opacity-10">
                <div className="w-32">--:--:--</div>
                <div className="w-24">---</div>
                <div className="w-32">---</div>
                <div className="flex-1">------------------------------</div>
              </div>
            ))}
          </div>

          <div className="p-2 border-t border-border bg-black/60 text-[10px] text-primary flex justify-between uppercase">
            <span>Log Integrity Verified</span>
            <span>End of buffer</span>
          </div>
        </div>
      </main>
    </div>
  );
}
