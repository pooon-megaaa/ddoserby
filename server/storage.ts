import { networkLogs, type InsertNetworkLog, type NetworkLog } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  // Logs
  createLog(log: InsertNetworkLog): Promise<NetworkLog>;
  getLogs(): Promise<NetworkLog[]>;
}

export class DatabaseStorage implements IStorage {
  async createLog(insertLog: InsertNetworkLog): Promise<NetworkLog> {
    const [log] = await db.insert(networkLogs).values(insertLog).returning();
    return log;
  }

  async getLogs(): Promise<NetworkLog[]> {
    return await db.select().from(networkLogs).orderBy(desc(networkLogs.timestamp)).limit(50);
  }
}

export const storage = new DatabaseStorage();
