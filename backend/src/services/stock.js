import { pool } from '../config/database.js';
import { HttpError } from '../utils/errors.js';

export async function createTransaction({ productId, type, quantity, notes, transactionDate, userId }) {
  if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) throw new HttpError(400, 'Quantity must be a positive integer');
  if (!['STOCK_IN', 'STOCK_OUT'].includes(type)) throw new HttpError(400, 'Invalid transaction type');
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [products] = await conn.execute('SELECT id, current_stock FROM products WHERE id=? AND is_archived=0 FOR UPDATE', [productId]);
    if (!products.length) throw new HttpError(404, 'Product not found');
    const current = products[0].current_stock; const qty = Number(quantity);
    if (type === 'STOCK_OUT' && current < qty) throw new HttpError(409, 'Insufficient stock');
    const next = type === 'STOCK_IN' ? current + qty : current - qty;
    await conn.execute('UPDATE products SET current_stock=? WHERE id=?', [next, productId]);
    const [result] = await conn.execute('INSERT INTO stock_transactions (product_id,user_id,type,quantity,notes,transaction_date) VALUES (?,?,?,?,?,?)', [productId,userId,type,qty,notes || null,transactionDate || new Date()]);
    await conn.execute('INSERT INTO activity_logs (user_id,action,entity_type,entity_id,details) VALUES (?,?,?,?,?)', [userId,type,'product',productId,JSON.stringify({ quantity: qty, before: current, after: next })]);
    await conn.commit(); return { id: result.insertId, productId: Number(productId), type, quantity: qty, stockAfter: next };
  } catch (error) { await conn.rollback(); throw error; } finally { conn.release(); }
}
