const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.sale_order ORDER BY date_order DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM public.sale_order WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Devis not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post('/', async (req, res) => {
  const { client_id, date, status, total } = req.body;
  try {
    const result =await pool.query(
  'INSERT INTO public.sale_order (partner_id, date_order, state, amount_total) VALUES ($1, $2, $3, $4) RETURNING *',
    [client_id, date, status, total]
  );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { client_id, date, status, total } = req.body;
  try {
    const result = await pool.query(
      `UPDATE public.sale_order SET partner_id=$1, date_order=$2, state=$3, amount_total=$4 WHERE id=$5 RETURNING *`,
      [client_id, date, status, total, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Devis not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM public.sale_order WHERE id=$1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Devis not found' });
    res.json({ message: 'Devis deleted', devis: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
