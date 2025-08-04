
const { Pool } = require('pg');

const pool = new Pool({
  user: 'openpg',           
  host: 'localhost',
  database: 'test',         
  password: 'openpgpwd', 
  port: 5432,
});

module.exports = pool;
