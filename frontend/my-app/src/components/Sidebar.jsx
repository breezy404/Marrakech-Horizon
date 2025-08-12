import React from 'react';
import { 
  Box, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemIcon,
  Typography,
  Divider,
  Avatar,
  Chip
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  ShoppingCart as SalesIcon,
  Description as QuotesIcon,
  Inventory as ProductsIcon,
  Notifications as AlertsIcon,
  Flight as TravelIcon,
  TrendingUp as StatsIcon
} from '@mui/icons-material';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: <DashboardIcon />, color: '#1976d2' },
  { to: '/ventes', label: 'Ventes', icon: <SalesIcon />, color: '#2ecc71' },
  { to: '/devis', label: 'Devis', icon: <QuotesIcon />, color: '#f39c12' },
  { to: '/produits', label: 'Produits', icon: <ProductsIcon />, color: '#9b59b6' },
  { to: '/alertes', label: 'Alertes', icon: <AlertsIcon />, color: '#e74c3c' },
];

function Sidebar() {
  return (
    <Box 
      sx={{ 
        width: 280,
        backgroundColor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '4px 0 20px rgba(0,0,0,0.08)',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: (theme) => theme.zIndex.drawer,
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, #1976d2, #42a5f5, #2ecc71, #f39c12)',
        }
      }}
    >
      {/* Header de la sidebar */}
      <Box sx={{ 
        p: 3, 
        borderBottom: '1px solid ',
        borderColor: 'divider',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        mt: 8, // Compensation pour le header fixe
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
        }
      }}>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <TravelIcon sx={{ fontSize: 32, mr: 2 }} />
            <Box>
              <Typography variant="h5" fontWeight="bold" sx={{ lineHeight: 1 }}>
                Marrakech
              </Typography>
              <Typography variant="h6" fontWeight="bold" sx={{ lineHeight: 1 }}>
                Horizon
              </Typography>
            </Box>
          </Box>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
            Gestion Voyages & Tourisme
          </Typography>
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 2 }}>
        <List sx={{ px: 2 }}>
          {links.map((link, index) => (
            <ListItem
              key={link.to}
              component={NavLink}
              to={link.to}
              sx={({ isActive }) => ({
                mx: 1,
                mb: 1,
               
                borderRadius: 3,
                backgroundColor: isActive ? 'primary.main' : 'transparent',
                color: isActive ? 'white' : 'text.primary',
                '&:hover': {
                  backgroundColor: isActive ? 'primary.dark' : 'action.hover',
                  transform: 'translateX(4px)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                py: 1,
                px: 3,
                position: 'relative',
                '&::before': isActive ? {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '4px',
                  height: '60%',
                  backgroundColor: 'white',
                  borderRadius: '0 2px 2px 0',
                } : {},
              })}
            >
              <ListItemIcon sx={{ 
                color: 'inherit', 
                minWidth: 40,
               
                '& .MuiSvgIcon-root': {
                  fontSize: 24
                }
              }}>
                {link.icon}
              </ListItemIcon>
              <ListItemText 
                primary={link.label} 
                sx={{ 
                  '& .MuiListItemText-primary': {
                    fontWeight: 600,
                    fontSize: '1rem'
                  }
                }}
              />
            </ListItem>
          ))}
        </List>

        {/* Section statistiques */}
        <Box sx={{ px: 3, py: 2 }}>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ 
            p: 2, 
            borderRadius: 2, 
            backgroundColor: 'action.hover',
            border: '1px solid',
            borderColor: 'divider'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <StatsIcon sx={{ fontSize: 20, color: 'primary.main', mr: 1 }} />
              <Typography variant="subtitle2" fontWeight="600">
                Statistiques Rapides
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Ventes du jour
              </Typography>
              <Typography variant="body2" fontWeight="600" color="success.main">
                +12%
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Devis en attente
              </Typography>
              <Typography variant="body2" fontWeight="600" color="warning.main">
                8
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Footer de la sidebar */}
      <Box sx={{ 
        p: 2, 
        borderTop: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.default'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar sx={{ width: 32, height: 32, mr: 2, bgcolor: 'primary.main' }}>
            <TravelIcon />
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="600">
              Mode Développement
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Version 1.0.0
            </Typography>
          </Box>
        </Box>
        <Chip 
          label="© 2025 Marrakech Horizon" 
          size="small" 
          variant="outlined"
          sx={{ width: '100%', fontSize: '0.75rem' }}
        />
      </Box>
    </Box>
  );
}

export default Sidebar;
