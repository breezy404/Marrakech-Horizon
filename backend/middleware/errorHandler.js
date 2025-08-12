const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Erreurs de base de données
  if (err.code === '23505') {
    return res.status(409).json({ 
      error: 'Conflit de données', 
      message: 'Cette ressource existe déjà' 
    });
  }

  if (err.code === '23503') {
    return res.status(400).json({ 
      error: 'Référence invalide', 
      message: 'Référence de clé étrangère invalide' 
    });
  }

  // Erreurs de validation JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: 'Token invalide', 
      message: 'Token d\'authentification invalide' 
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: 'Token expiré', 
      message: 'Token d\'authentification expiré' 
    });
  }

  // Erreurs de validation
  if (err.name === 'ValidationError') {
    return res.status(400).json({ 
      error: 'Données invalides', 
      message: err.message 
    });
  }

  // Erreur par défaut
  res.status(err.status || 500).json({ 
    error: 'Erreur serveur', 
    message: process.env.NODE_ENV === 'development' ? err.message : 'Une erreur est survenue'
  });
};

module.exports = errorHandler; 