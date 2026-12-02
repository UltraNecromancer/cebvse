// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { db } from './src/index'; 
import { sql } from 'drizzle-orm'; 
db.execute(sql`TRUNCATE TABLE daily_reports`).then(() => {
  console.log('Truncated');
  process.exit(0);
}).catch(console.error);
