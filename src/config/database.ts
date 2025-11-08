import { Pool, PoolClient } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const dbUrl = process.env["DATABASE_URL"];
if (!dbUrl) {
  throw new Error("❌ DATABASE_URL is not defined in .env");
}

const pool = new Pool({
 connectionString: dbUrl,
  ssl: false, 
});


pool.connect(
  (
    err: Error | undefined,
    client: PoolClient | undefined,
    release: (() => void) | undefined
  ) => {
    if (err) {
      console.error('No Connection to PostgreSQL Database', err.stack);
    } else if (client && release) {
      console.log('PostgreSQL Database Connected Successfully');
      release();
    }
  }
);

export default pool;