import React from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip
} from '@mui/material';

function SalesTable({ rows = [] }) {
  // Debug: afficher la structure des données
  console.log('SalesTable - Structure des données reçues:', rows);
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'sale': return 'success';
      case 'draft': return 'warning';
      case 'cancel': return 'error';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Intl.DateTimeFormat('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(new Date(dateString));
    } catch {
      return 'Date invalide';
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Client</TableCell>
            <TableCell>Montant Total</TableCell>
            <TableCell>Statut</TableCell>
            <TableCell>Date Commande</TableCell>
            <TableCell>Date de Création</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">Aucune vente disponible</TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.partner_id || 'N/A'}</TableCell>
                <TableCell>
                  {row.amount_total ? 
                    new Intl.NumberFormat('fr-MA', {
                      style: 'currency',
                      currency: 'MAD'
                    }).format(row.amount_total) : '0 MAD'
                  }
                </TableCell>
                <TableCell>
                  <Chip 
                    label={row.state || 'draft'} 
                    color={getStatusColor(row.state)}
                    size="small"
                  />
                </TableCell>
                <TableCell>{formatDate(row.date_order)}</TableCell>
                <TableCell>{formatDate(row.create_date)}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default SalesTable;
