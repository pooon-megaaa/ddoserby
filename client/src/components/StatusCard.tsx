import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatusCardProps {
  title: string;
  value: string | number;
  label?: string;
  icon?: ReactNode;
  variant?: "default" | "danger" | "warning";
  className?: string;
}

export function StatusCard({ title, value, label, icon, variant = "default", className }: StatusCardProps) {
  const variantStyles = {
    default: "border-primary text-primary",
    danger: "border-destructive text-destructive",
    warning: "border-accent text-accent",
  };

  return (
    <div className={cn("cyber-card p-6 flex items-start justify-between", className)}>
      <div>
        <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">
          {title}
        </h3>
        <div className={cn("text-3xl font-display font-bold tracking-wide neon-text", variantStyles[variant])}>
          {value}
        </div>
        {label && <p className="text-xs text-muted-foreground mt-2 font-mono">{label}</p>}
      </div>
      {icon && <div className={cn("opacity-50", variantStyles[variant])}>{icon}</div>}
    </div>
  );
}
