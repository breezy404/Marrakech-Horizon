const pool = require('./db');

async function getAllUsers(req, res) {
  try {
    const result = await pool.query('SELECT id, login, name FROM res_users');
    res.json(result.rows);
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

module.exports = { getAllUsers };