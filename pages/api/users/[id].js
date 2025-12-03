import db from '../../../lib/db';
import { verifyToken } from '../../../lib/auth';

function getTokenFromHeader(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7);
  return null;
}

export default async function handler(req, res) {
  const token = getTokenFromHeader(req);
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ error: 'Unauthorized' });

  const { id } = req.query;

  if (req.method === 'GET') {
    const result = await db.query('SELECT id, name, email FROM users WHERE id=$1', [id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Not found' });
    return res.json({ user: result.rows[0] });
  }

  if (req.method === 'PUT') {
    const { name, email, password } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });
    if (password) {
      const hashed = await require('bcryptjs').hash(password, 10);
      await db.query('UPDATE users SET name=$1,email=$2,password=$3 WHERE id=$4', [name, email, hashed, id]);
    } else {
      await db.query('UPDATE users SET name=$1,email=$2 WHERE id=$3', [name, email, id]);
    }
    const updated = await db.query('SELECT id, name, email, created_at FROM users WHERE id=$1', [id]);
    return res.json({ user: updated.rows[0] });
  }

  if (req.method === 'DELETE') {
    await db.query('DELETE FROM users WHERE id=$1', [id]);
    return res.status(204).end();
  }

  return res.status(405).end();
}
