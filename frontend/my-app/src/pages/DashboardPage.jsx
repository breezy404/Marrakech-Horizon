import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  CircularProgress, 
  Alert, 
  Grid, 
  Paper,
  Container,
  Card,
  CardContent,
  IconButton,
  Chip,
  LinearProgress
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  MoreVert,
  Visibility,
  ShoppingCart,
  Description,
  Inventory,
  Notifications
} from '@mui/icons-material';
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
        setError('Échec du chargement des KPIs, affichage des données de démonstration.');
      })
      .finally(() => setLoading(false));
  }, []);

  const pieData = (kpi?.topDestinations || DUMMY_KPI.topDestinations).map(d => ({ 
    name: d.destination, 
    value: d.sales 
  }));

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="400px"
        flexDirection="column"
        gap={2}
      >
        <CircularProgress size={60} />
        <Typography variant="body1" color="text.secondary">
          Chargement du tableau de bord...
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header de la page */}
      <Box mb={4}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="700" sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}>
              Tableau de Bord
            </Typography>
            <Typography variant="h6" color="text.secondary" fontWeight="400">
              Vue d'ensemble de vos activités et performances
            </Typography>
          </Box>
          <Chip 
            label="Temps réel" 
            color="success" 
            size="small"
            icon={<TrendingUp />}
          />
        </Box>
      </Box>

      {/* Message d'erreur */}
      {error && (
        <Alert severity="warning" sx={{ mb: 4, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {kpi && (
        <>
          {/* KPIs Widgets */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={6} md={3}>
              <KPIWidget 
                title="Total Ventes" 
                value={kpi.totalSales} 
                subtitle="Commandes"
                icon={<ShoppingCart />}
                trend="up"
                trendValue="+15%"
                color="primary"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPIWidget 
                title="Revenus (Avril)" 
                value={kpi.revenuePerMonth?.find(m => m.month === 'Apr')?.revenue || 0}
                subtitle="MAD"
                isCurrency
                icon={<TrendingUp />}
                trend="up"
                trendValue="+8%"
                color="success"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPIWidget 
                title="Destination Populaire" 
                value={kpi.topDestinations?.[0]?.destination || 'N/A'}
                subtitle="Top 1"
                icon={<Inventory />}
                color="warning"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <KPIWidget 
                title="Taux de Conversion" 
                value="85%"
                subtitle="Devis → Ventes"
                icon={<Description />}
                trend="up"
                trendValue="+5%"
                color="info"
              />
            </Grid>
          </Grid>

          {/* Graphiques et statistiques */}
          <Grid container spacing={3} mb={4} >
            <Grid item xs={12} lg={6}>
              <Paper elevation={0} sx={{ 
                p: 3, 
                height: 450,
                
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)',
                gap: 2,
                marginBottom: 3
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" fontWeight="600" color="text.primary">
                    Évolution des Revenus par Mois
                  </Typography>
                  <IconButton size="small">
                    <MoreVert />
                  </IconButton>
                </Box>
                <RevenueBarChart data={kpi.revenuePerMonth || DUMMY_KPI.revenuePerMonth} />
              </Paper>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Paper elevation={0} sx={{ 
                p: 3, 
                height: 450,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)'
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" fontWeight="600" color="text.primary">
                    Ventes par Destination
                  </Typography>
                  <IconButton size="small">
                    <MoreVert />
                  </IconButton>
                </Box>
                <SalesPieChart data={pieData} title="Répartition des ventes" />
              </Paper>
            </Grid>
          </Grid>

          {/* Section statistiques détaillées */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ 
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)'
              }}>
                <Typography variant="h6" fontWeight="600" mb={3}>
                  Performance des Destinations
                </Typography>
                {pieData.map((item, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" fontWeight="500">
                        {item.name}
                      </Typography>
                      <Typography variant="body2" fontWeight="600" color="primary.main">
                        {item.value} ventes
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(item.value / Math.max(...pieData.map(d => d.value))) * 100}
                      sx={{ 
                        height: 8, 
                        borderRadius: 4,
                        backgroundColor: 'action.hover',
                        '& .MuiLinearProgress-bar': {
                          borderRadius: 4,
                          background: `linear-gradient(90deg, ${['#1976d2', '#2ecc71', '#f39c12', '#9b59b6'][index % 4]}, ${['#42a5f5', '#58d68d', '#f7dc6f', '#bb8fce'][index % 4]})`
                        }
                      }}
                    />
                  </Box>
                ))}
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ 
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)'
              }}>
                <Typography variant="h6" fontWeight="600" mb={3}>
                  Activité Récente
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { text: 'Nouvelle vente enregistrée pour Marrakech', time: 'Il y a 5 min', color: 'success' },
                    { text: 'Devis validé pour Agadir', time: 'Il y a 15 min', color: 'info' },
                    { text: 'Nouveau produit ajouté', time: 'Il y a 1 heure', color: 'warning' },
                    { text: 'Mise à jour système terminée', time: 'Il y a 2 heures', color: 'primary' }
                  ].map((activity, index) => (
                    <Box key={index} sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      p: 2, 
                      borderRadius: 2,
                      backgroundColor: 'action.hover',
                      border: '1px solid',
                      borderColor: 'divider'
                    }}>
                      <Box sx={{ 
                        width: 8, 
                        height: 8, 
                        borderRadius: '50%', 
                        backgroundColor: `${activity.color}.main`,
                        mr: 2
                      }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight="500">
                          {activity.text}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}

export default DashboardPage; 