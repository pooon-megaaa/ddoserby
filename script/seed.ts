import { db } from "../server/db";
import { networkLogs } from "@shared/schema";

async function run() {
  await db.insert(networkLogs).values([
    { type: 'system', action: 'startup', details: 'System initialized successfully' },
    { type: 'vpn', action: 'check', details: 'VPN Integrity check passed' },
    { type: 'wifi', action: 'scan', details: 'Initial environment scan completed' }
  ]);
  console.log("Seeded!");
  process.exit(0);
}

run().catch((err) => {
  console.error("Error seeding:", err);
  process.exit(1);
});
