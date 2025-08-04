import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import AlertsList from '../components/AlertsContainer';
import api from '../services/api';

function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await api.get('/alertes');
        setAlerts(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load alerts');
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2} fontWeight="bold" color="primary">
        Alerts
      </Typography>

      {loading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && alerts.length > 0 && (
        <AlertsList rows={alerts} />
      )}

      {!loading && !error && alerts.length === 0 && (
        <Alert severity="info">No alerts found.</Alert>
      )}
    </Box>
  );
}

export default AlertsPage;
