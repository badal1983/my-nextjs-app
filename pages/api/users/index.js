//import db from '../../../lib/db';
import { verifyToken } from '../../../lib/auth';
import { pool } from '../config';

function getTokenFromHeader(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7);
  return null;
}

export default async function handler(req, res) {
      const client = await pool.connect();
  const token = getTokenFromHeader(req);
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'GET') {
    const result = await client.query('SELECT id, email FROM users ORDER BY id');
    return res.json({ users: result.rows });
  }

  if (req.method === 'POST') {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    const hashed = await require('bcryptjs').hash(password, 10);
    try {
      const result = await client.query(
        'INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id, name, email, created_at',
        [name, email, hashed]
      );
      return res.status(201).json({ user: result.rows[0] });
    } catch (err) {
      if (err.code === '23505') return res.status(409).json({ error: 'Email already registered' });
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
  }

  return res.status(405).end();
}
