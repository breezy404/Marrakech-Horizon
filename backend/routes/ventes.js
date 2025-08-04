const express = require('express');
const router = express.Router();
const pool = require('../db'); 
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM public.sale_order ORDER BY id ASC ');
    res.json(rows);
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

router.post('/', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
  const { client_id, date, total, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO ventes (client_id, date, total, status) VALUES ($1, $2, $3, $4) RETURNING *`,
      [client_id, date, total, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

router.put('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
  const { id } = req.params;
  const { client_id, date, total, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.sale_order SET client_id=$1, date=$2, total=$3, status=$4 WHERE id=$5 RETURNING *`,
      [client_id, date, total, status, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ message: 'Sale not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM public.sale_order WHERE id=$1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ message: 'Sale not found' });
    res.status(204).send(); 
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

module.exports = router;
