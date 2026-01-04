import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// In-memory simulation state
let vpnState = {
  connected: false,
  ip: "192.168.1.105", // Default local IP
  location: "Local",
  encrypted: false,
};

let stresserState = {
  active: false,
  target: "",
  packetsSent: 0,
  bandwidth: 0,
  intensity: 50,
  method: "TCP",
};

let wifiState = {
  ssid: "SkyNet_Ultra_5G",
  signalStrength: 75,
  channel: 6,
  noise: -90,
  isOptimized: false,
};

// Simulation intervals
function updateStresser() {
  if (stresserState.active) {
    // Scaling factor based on intensity
    const scale = stresserState.intensity / 10;
    stresserState.packetsSent += Math.floor((Math.random() * 50000 + 10000) * scale);
    stresserState.bandwidth = Math.floor((Math.random() * 1000 + 500) * scale); 
  } else {
    stresserState.bandwidth = 0;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // VPN Routes
  app.get(api.vpn.status.path, (_req, res) => {
    res.json(vpnState);
  });

  app.post(api.vpn.toggle.path, async (req, res) => {
    const { location } = api.vpn.toggle.input.parse(req.body);
    
    if (vpnState.connected) {
      // Disconnect
      vpnState = {
        connected: false,
        ip: "192.168.1.105",
        location: "Local",
        encrypted: false,
      };
      await storage.createLog({
        type: 'vpn',
        action: 'disconnect',
        details: 'Disconnected from VPN',
      });
    } else {
      // Connect
      vpnState = {
        connected: true,
        ip: `10.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        location: location,
        encrypted: true,
      };
      await storage.createLog({
        type: 'vpn',
        action: 'connect',
        details: `Connected to ${location}`,
      });
    }
    res.json(vpnState);
  });

  // WiFi Routes
  app.get(api.wifi.stats.path, (_req, res) => {
    // Fluctuate signal slightly for realism
    const fluctuation = Math.floor(Math.random() * 5) - 2;
    const currentStats = {
      ...wifiState,
      signalStrength: Math.min(100, Math.max(0, wifiState.signalStrength + fluctuation)),
    };
    res.json(currentStats);
  });

  app.post(api.wifi.optimize.path, async (_req, res) => {
    // Simulate optimization
    wifiState.channel = Math.floor(Math.random() * 11) + 1;
    wifiState.signalStrength = Math.min(100, wifiState.signalStrength + 15);
    wifiState.isOptimized = true;
    wifiState.noise = -95;

    await storage.createLog({
      type: 'wifi',
      action: 'optimize',
      details: `Optimized channel to ${wifiState.channel}`,
    });

    res.json({
      success: true,
      message: "Channel optimized for maximum throughput",
      newChannel: wifiState.channel,
    });
  });

  // Stresser Routes
  app.get(api.stresser.status.path, (_req, res) => {
    updateStresser(); // Update state on poll
    res.json(stresserState);
  });

  app.post(api.stresser.toggle.path, async (req, res) => {
    const { target, method, intensity } = api.stresser.toggle.input.parse(req.body);

    if (stresserState.active) {
      // Stop
      stresserState.active = false;
      stresserState.bandwidth = 0;
      await storage.createLog({
        type: 'stresser',
        action: 'stop',
        details: `Stopped stress test on ${stresserState.target}`,
      });
    } else {
      // Start
      stresserState.active = true;
      stresserState.target = target;
      stresserState.method = method;
      stresserState.intensity = intensity;
      stresserState.packetsSent = 0;
      await storage.createLog({
        type: 'stresser',
        action: 'start',
        details: `Started ${method} flood (Intensity: ${intensity}%) on ${target}`,
      });
    }

    res.json({
      active: stresserState.active,
      target: stresserState.target,
      message: stresserState.active ? `Attack simulation (${method}) started at ${intensity}% power` : "Attack simulation stopped",
    });
  });

  // Logs Route
  app.get(api.logs.list.path, async (_req, res) => {
    const logs = await storage.getLogs();
    res.json(logs);
  });

  return httpServer;
}
