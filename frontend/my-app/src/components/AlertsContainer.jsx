import React, { useEffect, useState } from 'react';
import AlertsList from './AlertsContainer';
import axios from 'axios';

function AlertsContainer() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/alertes') 
      .then(res => {
        setAlerts(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load alerts');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading alerts...</div>;
  if (error) return <div>{error}</div>;

  return <AlertsList rows={alerts} />;
}

export default AlertsContainer;
