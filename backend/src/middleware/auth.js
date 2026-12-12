import jwt from 'jsonwebtoken';
import { pool } from '../config/database.js';

export async function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ success: false, error: 'Authentication required' });
  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET);
    const [users] = await pool.execute('SELECT id,role,is_active FROM users WHERE id=?', [claims.id]);
    if (!users.length || !users[0].is_active || users[0].role !== claims.role) {
      return res.status(401).json({ success: false, error: 'Account is inactive or access has changed' });
    }
    req.user = { id: users[0].id, role: users[0].role };
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, error: 'Invalid or expired token' });
    }
    next(error);
  }
}
export const allow = (...roles) => (req, res, next) => roles.includes(req.user?.role)
  ? next() : res.status(403).json({ success: false, error: 'Insufficient permissions' });
