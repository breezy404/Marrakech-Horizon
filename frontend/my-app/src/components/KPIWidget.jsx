import React from 'react';
import { Card, CardContent, Typography, Box, Chip, IconButton } from '@mui/material';
import { TrendingUp, TrendingDown, MoreVert } from '@mui/icons-material';

function KPIWidget({ 
  title, 
  value, 
  subtitle, 
  color = 'primary', 
  icon, 
  isCurrency = false,
  trend = null,
  trendValue = null
}) {
  const formatValue = (val) => {
    if (isCurrency && typeof val === 'number') {
      return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(val);
    }
    return val;
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />;
    if (trend === 'down') return <TrendingDown sx={{ fontSize: 16, color: 'error.main' }} />;
    return null;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'success.main';
    if (trend === 'down') return 'error.main';
    return 'text.secondary';
  };

  const getColorGradient = () => {
    const colors = {
      primary: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
      success: 'linear-gradient(135deg, #2ecc71 0%, #58d68d 100%)',
      warning: 'linear-gradient(135deg, #f39c12 0%, #f7dc6f 100%)',
      error: 'linear-gradient(135deg, #e74c3c 0%, #ec7063 100%)',
      info: 'linear-gradient(135deg, #3498db 0%, #5dade2 100%)'
    };
    return colors[color] || colors.primary;
  };

  return (
    <Card 
      elevation={0}
      sx={{ 
        height: '100%',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          '& .kpi-icon': {
            transform: 'scale(1.1) rotate(5deg)',
          }
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: getColorGradient(),
        }
      }}
    >
      <CardContent sx={{ p: 3, position: 'relative' }}>
        {/* Header avec titre et icône */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {icon && (
              <Box 
                className="kpi-icon"
                sx={{ 
                  mr: 2,
                  p: 1.5,
                  borderRadius: 2,
                  background: getColorGradient(),
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  '& .MuiSvgIcon-root': {
                    fontSize: 24
                  }
                }}
              >
                {icon}
              </Box>
            )}
            <Typography 
              variant="subtitle2" 
              color="text.secondary" 
              sx={{ 
                fontWeight: 600,
                fontSize: '0.875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {title}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {trend && (
              <Chip
                icon={getTrendIcon()}
                label={trendValue}
                size="small"
                sx={{ 
                  backgroundColor: `${getTrendColor()}15`,
                  color: getTrendColor(),
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  height: 24
                }}
              />
            )}
            <IconButton size="small" sx={{ opacity: 0.6, '&:hover': { opacity: 1 } }}>
              <MoreVert fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Valeur principale */}
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: '1.75rem', sm: '2.25rem' },
            background: getColorGradient(),
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.2
          }}
        >
          {formatValue(value)}
        </Typography>

        {/* Sous-titre */}
        {subtitle && (
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ 
              fontSize: '0.875rem',
              fontWeight: 500,
              opacity: 0.8
            }}
          >
            {subtitle}
          </Typography>
        )}

        {/* Indicateur de progression */}
        {trend && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ 
              width: 40, 
              height: 4, 
              borderRadius: 2,
              background: getColorGradient(),
              opacity: 0.6
            }} />
            <Typography variant="caption" color="text.secondary">
              vs mois précédent
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default KPIWidget;
