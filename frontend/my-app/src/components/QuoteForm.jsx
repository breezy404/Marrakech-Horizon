import React, { useState } from 'react';
import { Box, TextField, Button, MenuItem } from '@mui/material';

function QuoteForm({ onSubmit, loading }) {
  const [client, setClient] = useState('');
  const [product, setProduct] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('pending');

  const isValid = client && product && amount > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    onSubmit?.({ agentId: 3, client, product, amount: parseFloat(amount), status }, resetForm);
  };

  const resetForm = () => {
    setClient('');
    setProduct('');
    setAmount('');
    setStatus('pending');
  };

  return (
    <Box component="form" display="flex" gap={2} mb={2} flexWrap="wrap" onSubmit={handleSubmit}>
      <TextField
        label="Client"
        id="client"
        fullWidth
        value={client}
        onChange={e => setClient(e.target.value)}
        required
      />
      <TextField
        label="Product"
        id="product"
        fullWidth
        value={product}
        onChange={e => setProduct(e.target.value)}
        required
      />
      <TextField
        label="Amount"
        id="amount"
        fullWidth
        type="number"
        inputProps={{ min: 1 }}
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required
      />
      <TextField
        label="Status"
        id="status"
        select
        fullWidth
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="confirmed">Confirmed</MenuItem>
      </TextField>
      <Button
        variant="contained"
        type="submit"
        disabled={!isValid || loading}
        sx={{ minWidth: 150 }}
      >
        {loading ? 'Adding...' : 'Add Quote'}
      </Button>
    </Box>
  );
}

export default QuoteForm;
