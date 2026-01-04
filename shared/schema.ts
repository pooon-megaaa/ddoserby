import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const networkLogs = pgTable("network_logs", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // 'vpn', 'wifi', 'stresser'
  action: text("action").notNull(),
  details: text("details"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users);
export const insertLogSchema = createInsertSchema(networkLogs).omit({ id: true, timestamp: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type NetworkLog = typeof networkLogs.$inferSelect;
export type InsertNetworkLog = z.infer<typeof insertLogSchema>;

// Simulation types
export interface VpnStatus {
  connected: boolean;
  ip: string;
  location: string;
  encrypted: boolean;
}

export interface WifiStats {
  ssid: string;
  signalStrength: number; // 0-100
  channel: number;
  noise: number;
  isOptimized: boolean;
}

export interface StressTestStatus {
  active: boolean;
  target: string;
  packetsSent: number;
  bandwidth: number; // Mbps
  intensity: number; // 1-100
  method: string;
}
