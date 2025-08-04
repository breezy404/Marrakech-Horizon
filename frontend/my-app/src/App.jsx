import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SalesPage from './pages/SalesPage';
import QuotesPage from './pages/QuotesPage';
import ProductsPage from './pages/ProductsPage';
import AlertsPage from './pages/AlertsPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Box } from '@mui/material';

function isAuthenticated() {
  return localStorage.getItem('token') === 'fake-token';
}
// function isAuthenticated() {
//   return !!localStorage.getItem('token'); // ✅ Kaycheck ila token kayn
// }

function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function App() {
  const authenticated = isAuthenticated();

  return (
    <Router>
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {authenticated && <Sidebar />}
        <Box sx={{ flex: 1 }}>
          {authenticated && <Header />}
          <Routes>
            <Route path="/login" element={authenticated ? <Navigate to="/" /> : <LoginPage />} />
            <Route path="/" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
            <Route path="/ventes" element={<PrivateRoute><SalesPage /></PrivateRoute>} />
            <Route path="/devis" element={<PrivateRoute><QuotesPage /></PrivateRoute>} />
            <Route path="/produits" element={<PrivateRoute><ProductsPage /></PrivateRoute>} />
            <Route path="/alertes" element={<PrivateRoute><AlertsPage /></PrivateRoute>} />
            {/* Route catch-all (optional) */}
            <Route path="*" element={<Navigate to={authenticated ? "/" : "/login"} replace />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
