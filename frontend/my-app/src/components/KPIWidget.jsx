import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

function KPIWidget({ title, value, color = 'primary', icon }) {
  return (
   <Card sx={{ minWidth: { xs: 120, sm: 150 }, flex: 1 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          {icon && <Box sx={{ mr: 1, color }}>{icon}</Box>}
          <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
        </Box>
        <Typography variant="h5" color={color} sx={{ fontWeight: 'bold' }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default KPIWidget;
