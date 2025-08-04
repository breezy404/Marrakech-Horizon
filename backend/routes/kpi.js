const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const pool = require('../db');

async function getMonthlyRevenue() {
  try {
    const result = await pool.query(`
      SELECT 
        TO_CHAR(date_order, 'Mon') AS month, 
        SUM(amount_total) AS total
      FROM sale_order
      GROUP BY month
      ORDER BY MIN(date_order);
    `);

    const monthlyRevenue = result.rows.map(row => ({
      month: row.month,
      total: parseFloat(row.total)
    }));

    const totalRevenue = monthlyRevenue.reduce((acc, cur) => acc + cur.total, 0);

    return { totalRevenue, monthlyRevenue };
  } catch (error) {
    console.error('Error fetching monthly revenue:', error);
    return { totalRevenue: 0, monthlyRevenue: [], error: error.message };
  }
}

async function getSalesByDestination() {
  try {
    const result = await pool.query(`
      SELECT partner_id, COUNT(*) AS total
      FROM sale_order
      GROUP BY partner_id;
    `);

    const salesByDestination = result.rows.map(row => ({
      destination: row.partner_id,
      total: parseInt(row.total)
    }));

    return { salesByDestination };
  } catch (error) {
    console.error('Error fetching sales by destination:', error);
    return { salesByDestination: [], error: error.message };
  }
}

router.get('/', authenticateToken, async (req, res) => {
  try {
    const revenue = await getMonthlyRevenue();
    const salesDest = await getSalesByDestination();
    res.json({
      totalRevenue: revenue.totalRevenue,
      monthlyRevenue: revenue.monthlyRevenue,
      salesByDestination: salesDest.salesByDestination,
      error: revenue.error || salesDest.error
    });
  } catch (err) {
    res.status(500).json({
      totalRevenue: 0,
      monthlyRevenue: [],
      salesByDestination: [],
      error: 'Failed to fetch KPIs from Odoo.'
    });
  }
});

router.get('/test', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.res_users');
    res.json(result.rows);
  } catch (error) {
    console.error('Database query error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
