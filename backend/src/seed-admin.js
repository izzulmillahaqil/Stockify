import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool } from './config/database.js';

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD in the environment.');
  process.exit(1);
}
if (ADMIN_PASSWORD.length < 16) {
  console.error('ADMIN_PASSWORD must be at least 16 characters.');
  process.exit(1);
}
try {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const [result] = await pool.execute(
    'INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)',
    [ADMIN_NAME, ADMIN_EMAIL, passwordHash, 'ADMIN']
  );
  console.log(`Created initial administrator with id ${result.insertId}.`);
} catch (error) {
  if (error.code === 'ER_DUP_ENTRY') console.error('That email already exists; no user was changed.');
  else console.error('Admin seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
