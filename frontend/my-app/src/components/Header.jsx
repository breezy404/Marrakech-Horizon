import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Badge,
  Divider
} from '@mui/material';
import {
  AccountCircle,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  DeveloperMode as DevIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { apiUtils } from '../services/api';

function Header() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [notificationsAnchor, setNotificationsAnchor] = React.useState(null);
  const user = apiUtils.getUser() || { name: 'Utilisateur Développement', login: 'dev_user' };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotifications = (event) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchor(null);
  };

  const handleLogout = () => {
    apiUtils.logout();
  };

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        backgroundColor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(20px)',
        background: 'rgba(255, 255, 255, 0.95)',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        top: 0,
        left: 0,
        right: 0,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Section gauche */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '1.5rem',
              letterSpacing: '-0.5px'
            }}
          >
            Dashboard
          </Typography>

          {/* Indicateur de mode développement */}
          <Chip
            icon={<DevIcon />}
            label="Mode Développement"
            color="warning"
            size="small"
            sx={{
              ml: 3,
              fontWeight: 600,
              '& .MuiChip-icon': {
                fontSize: 16
              }
            }}
          />
        </Box>

        {/* Section droite */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Bouton de recherche */}
          <IconButton
            size="large"
            color="inherit"
            sx={{
              backgroundColor: 'action.hover',
              '&:hover': {
                backgroundColor: 'action.selected'
              }
            }}
          >
            <SearchIcon />
          </IconButton>

          {/* Bouton thème */}
          <IconButton
            size="large"
            color="inherit"
            sx={{
              backgroundColor: 'action.hover',
              '&:hover': {
                backgroundColor: 'action.selected'
              }
            }}
          >
            <LightModeIcon />
          </IconButton>

          {/* Notifications */}
          <IconButton
            size="large"
            color="inherit"
            onClick={handleNotifications}
            sx={{
              backgroundColor: 'action.hover',
              '&:hover': {
                backgroundColor: 'action.selected'
              }
            }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Menu utilisateur */}
          <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
            <Box sx={{ textAlign: 'right', mr: 2 }}>
              <Typography variant="body2" fontWeight="600" color="text.primary">
                {user?.name || 'Utilisateur'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.role || 'Administrateur'}
              </Typography>
            </Box>

            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
              sx={{
                border: '2px solid',
                borderColor: 'primary.main',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'white'
                }
              }}
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
          </Box>

          {/* Menu utilisateur */}
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: 200,
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }
            }}
          >
            <MenuItem onClick={handleClose} sx={{ py: 1.5 }}>
              <AccountCircle sx={{ mr: 2, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" fontWeight="600">
                  Profil
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Gérer votre compte
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem onClick={handleClose} sx={{ py: 1.5 }}>
              <SettingsIcon sx={{ mr: 2, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" fontWeight="600">
                  Paramètres
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Configuration
                </Typography>
              </Box>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: 'error.main' }}>
              <LogoutIcon sx={{ mr: 2 }} />
              <Typography variant="body2" fontWeight="600">
                Déconnexion
              </Typography>
            </MenuItem>
          </Menu>

          {/* Menu notifications */}
          <Menu
            anchorEl={notificationsAnchor}
            open={Boolean(notificationsAnchor)}
            onClose={handleNotificationsClose}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: 300,
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }
            }}
          >
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" fontWeight="600">
                Notifications
              </Typography>
            </Box>
            <MenuItem onClick={handleNotificationsClose}>
              <Typography variant="body2">
                Nouvelle vente enregistrée
              </Typography>
            </MenuItem>
            <MenuItem onClick={handleNotificationsClose}>
              <Typography variant="body2">
                Devis en attente de validation
              </Typography>
            </MenuItem>
            <MenuItem onClick={handleNotificationsClose}>
              <Typography variant="body2">
                Mise à jour système disponible
              </Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
