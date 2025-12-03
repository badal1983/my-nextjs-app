import { pool } from '../../../lib/db';

export default async function handler(req, res) {
  switch (req.method) {
    case 'GET':
      try {
        const { rows } = await pool.query('SELECT * FROM products ORDER BY name');
        res.status(200).json(rows);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    case 'POST':
      try {
        const { name, description, price, category_id } = req.body;
        if (!name || !price || !category_id) {
          return res.status(400).json({ error: 'Name, price, and category are required' });
        }
        const { rows } = await pool.query(
          'INSERT INTO products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
          [name, description, price, category_id]
        );
        res.status(201).json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}