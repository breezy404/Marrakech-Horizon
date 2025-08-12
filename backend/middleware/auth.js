
  const jwt = require('jsonwebtoken');
  // TEMPORAIRE : Désactiver l'authentification pour le développement
  const BYPASS_AUTH = true; // Changez à false pour réactiver l'authentification

  function authenticateToken(rep, res, next){
  // Bypass temporaire de l'authentification
     if (BYPASS_AUTH){
      // Créer un utilisateur fictif pour le développement
       req.user = {
        id:1,
        name: 'Utlisateur Développement',
        login: 'dev_user',
        role: 'admin'
       };
       return next();
     }
  

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Aucun token fourni' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      console.error('Erreur lors de la vérification du token :', err);

      // Gestion des erreurs spécifiques
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ error: 'Token expiré' });
      } else if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ error: 'Token invalide' });
      } else {
        return res.status(401).json({ error: 'Erreur d\'authentification' });
      }
    }

    req.user = user;
    next();
  });
}

function authorizeRoles(...roles) {
  return (req, res, next) => {
    // Bypass temporaire de l'autorisation
    if (BYPASS_AUTH) {
      return next();
    }

    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Accès refusé : rôle non autorisé' });
    }
    next();
  };
}

module.exports = { authenticateToken, authorizeRoles };
