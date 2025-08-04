import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import QuoteForm from '../components/QuoteForm';
import QuoteTable from '../components/QuoteTable';
import api from '../services/api';

function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const fetchQuotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/devis');
      setQuotes(res.data);
    } catch {
      setError('Failed to load quotes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleAddQuote = async (data, resetForm) => {
    setFormLoading(true);
    try {
      await api.post('/devis', data);
      await fetchQuotes();
      resetForm();
    } catch {
      alert('Failed to add quote');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>Quotes</Typography>
      <QuoteForm onSubmit={handleAddQuote} loading={formLoading} />
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && <QuoteTable rows={quotes} />}
    </Box>
  );
}

export default QuotesPage;
