import { Link, useLocation } from "wouter";
import { Shield, Wifi, Activity, Terminal, Lock, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Traffic Stresser", icon: Activity },
  { href: "/vpn", label: "VPN Manager", icon: Lock },
  { href: "/wifi", label: "WiFi Ultra", icon: Wifi },
  { href: "/logs", label: "System Logs", icon: Terminal },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 h-screen border-r border-border bg-card/50 backdrop-blur flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Globe className="w-6 h-6 text-primary animate-pulse" />
          <h1 className="text-xl font-display font-bold text-foreground tracking-widest neon-text">
            NET<span className="text-secondary">RUNNER</span>
          </h1>
        </div>
        <div className="mt-2 text-[10px] text-muted-foreground font-mono uppercase">
          v2.0.4 [Build 4912]
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-sm cursor-pointer transition-all duration-300 group relative overflow-hidden",
                  isActive
                    ? "bg-primary/10 text-primary border-l-2 border-primary"
                    : "text-muted-foreground hover:text-primary hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "neon-text")} />
                <span className="font-mono text-sm tracking-wide uppercase">
                  {item.label}
                </span>
                
                {/* Hover effect highlight */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border bg-black/40">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00ff88]" />
          <span className="text-xs text-primary font-mono">SYSTEM ONLINE</span>
        </div>
        <div className="mt-1 text-[10px] text-muted-foreground font-mono truncate">
          UID: 0x4F92A...
        </div>
      </div>
    </aside>
  );
}
