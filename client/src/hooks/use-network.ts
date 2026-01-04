import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { User, NetworkLog } from "@shared/schema";

// VPN Hooks
export function useVpnStatus() {
  return useQuery({
    queryKey: [api.vpn.status.path],
    queryFn: async () => {
      const res = await fetch(api.vpn.status.path);
      if (!res.ok) throw new Error("Failed to fetch VPN status");
      return api.vpn.status.responses[200].parse(await res.json());
    },
    refetchInterval: 5000, // Poll for "real-time" feel
  });
}

export function useToggleVpn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (location: string) => {
      const res = await fetch(api.vpn.toggle.path, {
        method: api.vpn.toggle.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location }),
      });
      if (!res.ok) throw new Error("Failed to toggle VPN");
      return api.vpn.toggle.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.vpn.status.path] });
      queryClient.invalidateQueries({ queryKey: [api.logs.list.path] });
    },
  });
}

// WiFi Hooks
export function useWifiStats() {
  return useQuery({
    queryKey: [api.wifi.stats.path],
    queryFn: async () => {
      const res = await fetch(api.wifi.stats.path);
      if (!res.ok) throw new Error("Failed to fetch WiFi stats");
      return api.wifi.stats.responses[200].parse(await res.json());
    },
    refetchInterval: 3000,
  });
}

export function useOptimizeWifi() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.wifi.optimize.path, {
        method: api.wifi.optimize.method,
      });
      if (!res.ok) throw new Error("Failed to optimize WiFi");
      return api.wifi.optimize.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.wifi.stats.path] });
      queryClient.invalidateQueries({ queryKey: [api.logs.list.path] });
    },
  });
}

// Stresser Hooks
export function useStresserStatus() {
  return useQuery({
    queryKey: [api.stresser.status.path],
    queryFn: async () => {
      const res = await fetch(api.stresser.status.path);
      if (!res.ok) throw new Error("Failed to fetch Stresser status");
      return api.stresser.status.responses[200].parse(await res.json());
    },
    refetchInterval: 2000,
  });
}

export function useToggleStresser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { target: string; method: "TCP" | "UDP" | "HTTP" }) => {
      const res = await fetch(api.stresser.toggle.path, {
        method: api.stresser.toggle.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to toggle Stresser");
      return api.stresser.toggle.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.stresser.status.path] });
      queryClient.invalidateQueries({ queryKey: [api.logs.list.path] });
    },
  });
}

// Logs Hooks
export function useNetworkLogs() {
  return useQuery({
    queryKey: [api.logs.list.path],
    queryFn: async () => {
      const res = await fetch(api.logs.list.path);
      if (!res.ok) throw new Error("Failed to fetch logs");
      return api.logs.list.responses[200].parse(await res.json());
    },
    refetchInterval: 5000,
  });
}
