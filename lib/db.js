const { Pool } = require('pg');

let pool;

if (!pool) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10
  });
}

module.exports = {
  query: (text, params) => pool.query(text, params),
};
