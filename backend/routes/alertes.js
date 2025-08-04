const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const pool = require('../db');

router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM alertes ORDER BY date DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Erreur lors du fetch des alertes:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.post('/', authenticateToken, async (req, res) => {
  const { message, type, date } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO alertes (message, type, date) VALUES ($1, $2, $3) RETURNING *',
      [message, type, date]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'alerte:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
