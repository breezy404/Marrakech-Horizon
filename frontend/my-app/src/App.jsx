import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import SalesPage from './pages/SalesPage';
import QuotesPage from './pages/QuotesPage';
import ProductsPage from './pages/ProductsPage';
import AlertsPage from './pages/AlertsPage';
import LoginPage from './pages/LoginPage';
import { apiUtils } from './services/api';
import './App.css';

const BYPASS_AUTH = true; // Changez à false pour réactiver l'authentification

function isAuthenticated() {
  if (BYPASS_AUTH) {
    return true;
  }
  const token = localStorage.getItem('token');
  return !!token && token !== 'fake-token';
}

function App() {
  const authenticated = isAuthenticated();

  if (BYPASS_AUTH) {
    return (
      <Router>
        <Box className="app-container" sx={{ height: '100vh', width: '100%' }}>
          <Sidebar />
          <Box 
            className="main-content" 
            sx={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              ml: '280px', // Compensation pour la sidebar fixe
            }}
          >
            <Header />
            <Box 
              className="content-area" 
              sx={{ 
                flex: 1, 
                overflow: 'auto', 
                pt: 8, // Compensation pour le header fixe
                px: 3,
                pb: 3
              }}
            >
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/ventes" element={<SalesPage />} />
                <Route path="/devis" element={<QuotesPage />} />
                <Route path="/produits" element={<ProductsPage />} />
                <Route path="/alertes" element={<AlertsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    );
  }

  if (!authenticated) {
    return <LoginPage />;
  }

  return (
    <Router>
      <Box className="app-container" sx={{ height: '100vh', width: '100%' }}>
        <Sidebar />
        <Box 
          className="main-content" 
          sx={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            ml: '280px', // Compensation pour la sidebar fixe
          }}
        >
          <Header />
          <Box 
            className="content-area" 
            sx={{ 
              flex: 1, 
              overflow: 'auto', 
              pt: 8, // Compensation pour le header fixe
              px: 3,
              pb: 3
            }}
          >
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/ventes" element={<SalesPage />} />
              <Route path="/devis" element={<QuotesPage />} />
              <Route path="/produits" element={<ProductsPage />} />
              <Route path="/alertes" element={<AlertsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
