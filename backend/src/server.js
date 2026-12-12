import 'dotenv/config';
import app from './app.js';
import { pool } from './config/database.js';
const port=Number(process.env.PORT||4000);
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET must be configured with at least 32 characters.');
  process.exit(1);
}
try { await pool.query('SELECT 1'); app.listen(port,()=>console.log(`Stockify API listening on ${port}`)); }
catch(error){ console.error('Database connection failed:',error.message); process.exit(1); }
