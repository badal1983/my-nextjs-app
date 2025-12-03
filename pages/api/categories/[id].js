import { pool } from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      try {
        const { rows } = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
        if (rows.length === 0) {
          return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    case 'PUT':
      try {
        const { name } = req.body;
        if (!name) {
          return res.status(400).json({ error: 'Name is required' });
        }
        const { rows } = await pool.query('UPDATE categories SET name = $1 WHERE id = $2 RETURNING *', [name, id]);
        if (rows.length === 0) {
          return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    case 'DELETE':
      try {
        const { rowCount } = await pool.query('DELETE FROM categories WHERE id = $1', [id]);
        if (rowCount === 0) {
          return res.status(404).json({ error: 'Category not found' });
        }
        res.status(204).end();
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}