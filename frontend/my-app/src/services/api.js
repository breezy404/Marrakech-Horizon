import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000, // 10 secondes de timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour les requêtes
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token && token !== 'fake-token') {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    // Log des requêtes en développement
    if (process.env.NODE_ENV === 'development') {
      console.log(` API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    
    return config;
  },
  error => {
    console.error(' Request error:', error);
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
api.interceptors.response.use(
  response => {
    // Log des réponses en développement
    if (process.env.NODE_ENV === 'development') {
      console.log(`API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  error => {
    console.error(' Response error:', error);
    
    if (error.response) {
      // Erreur avec réponse du serveur
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Token expiré ou invalide
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          
          // Redirection vers login seulement si on n'est pas déjà sur la page login
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          break;
          
        case 403:
          // Accès refusé
          console.error('Accès refusé:', data);
          break;
          
        case 404:
          // Ressource non trouvée
          console.error('Ressource non trouvée:', data);
          break;
          
        case 500:
          // Erreur serveur
          console.error('Erreur serveur:', data);
          break;
          
        default:
          console.error(`Erreur ${status}:`, data);
      }
    } else if (error.request) {
      // Erreur de réseau (pas de réponse du serveur)
      console.error('Erreur de connexion au serveur');
      
      // Afficher un message d'erreur plus convivial
      if (window.location.pathname !== '/login') {
        // Vous pourriez utiliser un système de notification ici
        console.error('Impossible de se connecter au serveur. Vérifiez votre connexion internet.');
      }
    } else {
      // Erreur de configuration
      console.error('Erreur de configuration:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Fonctions utilitaires
export const apiUtils = {
  // Vérifier si l'utilisateur est connecté
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token && token !== 'fake-token';
  },
  
  // Déconnexion
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },
  
  // Obtenir les informations utilisateur
  getUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
  
  // Vérifier le token
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify');
      return response.data.valid;
    } catch {
      return false;
    }
  }
};

export default api; 