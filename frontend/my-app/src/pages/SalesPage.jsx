import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, CircularProgress, Alert } from '@mui/material';
import SalesTable from '../components/SalesTable';
import api from '../services/api';

function SalesPage() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSales = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/ventes');
      setSales(res.data);
    } catch {
      setError('Failed to load sales');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleAddSaleClick = () => {
    alert('Add Sale functionality to be implemented.');
  };

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Sales</Typography>
        <Button variant="contained" onClick={handleAddSaleClick}>Add Sale</Button>
      </Box>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && <SalesTable rows={sales} />}
    </Box>
  );
}

export default SalesPage;
