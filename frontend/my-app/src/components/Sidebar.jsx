import React from 'react';
import { Box, List, ListItem, ListItemText } from '@mui/material';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/ventes', label: 'Sales' },
  { to: '/devis', label: 'Quotes' },
  { to: '/produits', label: 'Products' },
  { to: '/alertes', label: 'Alerts' },
];

function Sidebar() {
  return (
    <Box width={200} bgcolor="#f0f0f0" minHeight="100vh" p={2}>
      <List>
        {links.map(link => (
          <ListItem
            key={link.to}
            component={NavLink}
            to={link.to}
            style={({ isActive }) => ({
              background: isActive ? '#e0e0e0' : 'none',
              borderRadius: '5px',
              marginBottom: '5px',
            })}
          >
            <ListItemText primary={link.label} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default Sidebar;
