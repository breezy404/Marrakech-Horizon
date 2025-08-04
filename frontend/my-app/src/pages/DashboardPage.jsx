import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert, Grid } from '@mui/material';
import KPIWidget from '../components/KPIWidget';
import RevenueBarChart from '../components/RevenueBarChart';
import SalesPieChart from '../components/SalesPieChart';
import api from '../services/api';

const DUMMY_KPI = {
  totalSales: 120,
  revenuePerMonth: [
    { month: 'Jan', revenue: 12000 },
    { month: 'Feb', revenue: 15000 },
    { month: 'Mar', revenue: 18000 },
    { month: 'Apr', revenue: 20000 },
  ],
  topDestinations: [
    { destination: 'Marrakech', sales: 40 },
    { destination: 'Agadir', sales: 30 },
    { destination: 'Essaouira', sales: 20 },
  ]
};

function DashboardPage() {
  const [kpi, setKpi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get('/kpi')
      .then(res => {
        setKpi(res.data);
        setError(null);
      })
      .catch(() => {
        setKpi(DUMMY_KPI);
        setError('Failed to load KPIs, showing demo data.');
      })
      .finally(() => setLoading(false));
  }, []);

  const pieData = (kpi?.topDestinations || DUMMY_KPI.topDestinations).map(d => ({ name: d.destination, value: d.sales }));

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>Dashboard</Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="warning">{error}</Alert>}
      {kpi && (
        <>
          <Box display="flex" gap={2} mb={4} flexWrap="wrap">
            <KPIWidget title="Total Sales" value={kpi.totalSales} />
            <KPIWidget title="Revenue (Apr)" value={kpi.revenuePerMonth?.find(m => m.month === 'Apr')?.revenue || 0} />
            <KPIWidget title="Top Destination" value={kpi.topDestinations?.[0]?.destination || ''} />
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <RevenueBarChart data={kpi.revenuePerMonth || DUMMY_KPI.revenuePerMonth} />
            </Grid>
            <Grid item xs={12} md={6}>
              <SalesPieChart data={pieData} title="Sales by Destination" />
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
}

export default DashboardPage; 