import { pool } from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      try {
        const { rows } = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
        if (rows.length === 0) {
          return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    case 'PUT':
      try {
        const { name, description, price, category_id } = req.body;
        if (!name || !price || !category_id) {
          return res.status(400).json({ error: 'Name, price, and category are required' });
        }
        const { rows } = await pool.query(
          'UPDATE products SET name = $1, description = $2, price = $3, category_id = $4 WHERE id = $5 RETURNING *',
          [name, description, price, category_id, id]
        );
        if (rows.length === 0) {
          return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    case 'DELETE':
      try {
        const { rowCount } = await pool.query('DELETE FROM products WHERE id = $1', [id]);
        if (rowCount === 0) {
          return res.status(404).json({ error: 'Product not found' });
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