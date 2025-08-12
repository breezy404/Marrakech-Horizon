const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

// Route protégée de test
router.get('/', authenticateToken, (req, res) => {
  res.json({ message: 'Protected route accessed', user: req.user });
});

// Route de test des tables Odoo (sans authentification pour le développement)
router.get('/tables', async (req, res) => {
  try {
    console.log('Testing Odoo tables access...');
    
    const tables = [
      { name: 'res_users', description: 'Utilisateurs Odoo' },
      { name: 'sale_order', description: 'Commandes de vente' },
      { name: 'project_project', description: 'Projets/Produits' },
      { name: 'alertes', description: 'Alertes système' }
    ];

    const results = {};

    for (const table of tables) {
      try {
        const result = await pool.query(`SELECT COUNT(*) as count FROM public.${table.name}`);
        results[table.name] = {
          success: true,
          count: parseInt(result.rows[0].count),
          description: table.description
        };
      } catch (err) {
        results[table.name] = {
          success: false,
          error: err.message,
          description: table.description
        };
      }
    }

    res.json({
      success: true,
      message: 'Test des tables Odoo terminé',
      timestamp: new Date().toISOString(),
      results
    });

  } catch (error) {
    console.error('Test tables error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur lors du test des tables',
      details: error.message 
    });
  }
});

// Route de test de la connexion à la base de données
router.get('/db-connection', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as current_time, version() as postgres_version');
    res.json({
      success: true,
      message: 'Connexion à la base de données réussie',
      timestamp: new Date().toISOString(),
      db_time: result.rows[0].current_time,
      postgres_version: result.rows[0].postgres_version.split(' ')[0]
    });
  } catch (error) {
    console.error('Database connection test error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur de connexion à la base de données',
      details: error.message 
    });
  }
});

// Route pour lister toutes les tables disponibles
router.get('/list-tables', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT table_name, table_type
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    
    res.json({
      success: true,
      message: 'Liste des tables disponibles',
      tables: result.rows
    });
  } catch (error) {
    console.error('List tables error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur lors de la récupération de la liste des tables',
      details: error.message 
    });
  }
});

module.exports = router; 