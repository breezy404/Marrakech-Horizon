import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert, TextField, MenuItem } from '@mui/material';
import ProductsTable from '../components/ProductsTable';
import api from '../services/api';

const PRODUCT_TYPES = [
  { value: '', label: 'All' },
  { value: 'vol', label: 'Flight' },
  { value: 'hôtel', label: 'Hotel' },
  { value: 'croisière', label: 'Cruise' },
];

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);
  const [filterName, setFilterName] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get('/produits');
        setProducts(res.data);
      } catch {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filtered = products.filter(p =>
    (!filterName || p.name.toLowerCase().includes(filterName.toLowerCase())) &&
    (!filterType || p.type === filterType)
  );

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>Products</Typography>
      <Box display="flex" gap={2} mb={2} flexWrap="wrap">
        <TextField
          label="Filter by name"
          value={filterName}
          onChange={e => setFilterName(e.target.value)}
          size="small"
          sx={{ minWidth: 200 }}
        />
        <TextField
          label="Type"
          select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          size="small"
          sx={{ minWidth: 150 }}
        >
          {PRODUCT_TYPES.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
          ))}
        </TextField>
      </Box>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && filtered.length > 0 && <ProductsTable rows={filtered} />}
      {!loading && !error && filtered.length === 0 && <Alert severity="info">No products found.</Alert>}
    </Box>
  );
}

export default ProductsPage;
