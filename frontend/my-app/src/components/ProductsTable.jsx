import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography
} from '@mui/material';

function ProductsTable({ rows = [] }) {
  return (
    <TableContainer component={Paper} sx={{ mt: 2, borderRadius: 2, boxShadow: 3 }}>
      <Typography variant="h6" sx={{ p: 2 }}>Liste des Produits</Typography>
      <Table size="small">
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell><strong>ID</strong></TableCell>
            <TableCell><strong>Nom</strong></TableCell>
            <TableCell><strong>Type</strong></TableCell>
            <TableCell><strong>Partenaire</strong></TableCell>
            <TableCell><strong>Prix</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.type || '—'}</TableCell>
                <TableCell>{row.partner || '—'}</TableCell>
                <TableCell>{row.price?.toFixed(2) || '0.00'} MAD</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} align="center">
                Aucun produit disponible
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductsTable;
