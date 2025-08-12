const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const pool = require('../db');

// Route avec authentification (production)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.project_project ORDER BY id ASC ');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
});

// Route de test sans authentification (développement uniquement)
router.get('/test', async (req, res) => {
  try {
    console.log('Test route - Fetching products without authentication');
    const result = await pool.query('SELECT * FROM public.project_project ORDER BY id ASC ');
    res.json({
      success: true,
      message: 'Test route - Products fetched successfully',
      count: result.rows.length,
      data: result.rows
    });
  } catch (err) {
    console.error('Test route error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch products', 
      error: err.message 
    });
  }
});

// Route pour obtenir les informations de la table (structure)
router.get('/info', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT column_name, data_type, is_nullable 
      FROM public.project_project 
      WHERE table_name = 'project_project' 
      AND table_schema = 'public'
      ORDER BY ordinal_position;
    `);
    res.json({
      success: true,
      table: 'public.project_project',
      columns: result.rows
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch table info', 
      error: err.message 
    });
  }
});

module.exports = router;