const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const pool = require('../db'); 

// Validation des données de connexion
const validateLoginData = (login, password) => {
  const errors = [];
  
  if (!login || !login.trim()) {
    errors.push('Login requis');
  }
  
  if (!password || password.length < 6) {
    errors.push('Mot de passe requis (minimum 6 caractères)');
  }
  
  return errors;
};

router.post('/login', async (req, res) => {
  const { login, password } = req.body;

  // Validation des données
  const validationErrors = validateLoginData(login, password);
  if (validationErrors.length > 0) {
    return res.status(400).json({ 
      error: 'Données invalides', 
      messages: validationErrors 
    });
  }

  try {
    // Recherche de l'utilisateur
    const result = await pool.query(
      'SELECT * FROM public.res_users WHERE login = $1 AND active = true', 
      [login.trim().toLowerCase()]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ 
        error: 'Authentification échouée', 
        message: 'Login ou mot de passe incorrect' 
      });
    }
    
    const user = result.rows[0];

    // Vérification du mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ 
        error: 'Authentification échouée', 
        message: 'Login ou mot de passe incorrect' 
      });
    }

    // Génération du token JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        role: user.role || 'user', 
        name: user.name, 
        login: user.login
      },
      process.env.JWT_SECRET || 'fallback-secret-key',
      { expiresIn: '8h' }
    );

    // Log de connexion réussie
    console.log(`Login successful for user: ${user.login}`);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        login: user.login,
        role: user.role || 'user'
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ 
      error: 'Erreur serveur', 
      message: 'Impossible de traiter la demande de connexion' 
    });
  }
});

// Route de déconnexion (optionnelle)
router.post('/logout', (req, res) => {
  // En production, vous pourriez ajouter le token à une liste noire
  res.json({ success: true, message: 'Déconnexion réussie' });
});

// Route de vérification de token
router.get('/verify', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token manquant' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-key');
    res.json({ valid: true, user: decoded });
  } catch (err) {
    res.status(401).json({ error: 'Token invalide' });
  }
});

// Route pour créer un utilisateur temporaire (UNIQUEMENT EN DÉVELOPPEMENT)
router.post('/create-temp-user', async (req, res) => {
  // Vérifier que nous sommes en mode développement
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ 
      error: 'Accès refusé', 
      message: 'Cette route n\'est disponible qu\'en mode développement' 
    });
  }

  try {
    console.log(' Création d\'un utilisateur temporaire via API...');

    // Données de l'utilisateur temporaire
    const tempUser = {
      name: 'Utilisateur Temporaire',
      login: 'temp_user',
      password: 'TempPass123!',
      active: true
    };

    // Hashage du mot de passe
    const hashedPassword = await bcrypt.hash(tempUser.password, 10);

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await pool.query(
      'SELECT id FROM public.res_users WHERE login = $1',
      [tempUser.login]
    );

    let result;
    if (existingUser.rows.length > 0) {
      // Mettre à jour l'utilisateur existant
      result = await pool.query(
        `UPDATE public.res_users 
         SET password = $1, name = $2, active = $3, write_date = NOW()
         WHERE login = $4 
         RETURNING id, name, login`,
        [hashedPassword, tempUser.name, tempUser.active, tempUser.login]
      );
      
      console.log('Utilisateur temporaire mis à jour !');
    } else {
      // Créer un nouvel utilisateur
      result = await pool.query(
        `INSERT INTO public.res_users 
         (name, login, password, active, create_date, write_date) 
         VALUES ($1, $2, $3, $4, NOW(), NOW()) 
         RETURNING id, name, login`,
        [tempUser.name, tempUser.login, hashedPassword, tempUser.active]
      );

      console.log('Utilisateur temporaire créé !');
    }
  
    res.json({
      success: true,
      message: 'Utilisateur temporaire créé/mis à jour avec succès',
      user: {
        ...result.rows[0],
        password: tempUser.password // Retourner le mot de passe en clair pour l'affichage
      },
      loginInfo: {
        login: tempUser.login,
        password: tempUser.password,
        url: 'http://localhost:5173/login'
      }
    });

  } catch (error) {
    console.error('Erreur lors de la création de l\'utilisateur :', error);
    res.status(500).json({ 
      error: 'Erreur serveur', 
      message: 'Impossible de créer l\'utilisateur temporaire',
      details: error.message 
    });
  }
});

module.exports = router;
