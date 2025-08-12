# Marrakech Horizon - Système de Gestion d'Agence de Voyage

## 📋 Description

Marrakech Horizon est un système de dashboard et de reporting pour agence de voyage qui se connecte à **Odoo ERP** via **PostgreSQL** pour extraire et visualiser les données de vente, devis, produits et alertes.

## 🏗️ Architecture

```
Odoo ERP → PostgreSQL → Backend Node.js → Frontend React → Dashboard
```

### Technologies utilisées

**Backend :**
- Node.js + Express
- PostgreSQL (connexion directe aux tables Odoo)
- JWT pour l'authentification
- bcryptjs pour le hachage des mots de passe

**Frontend :**
- React 19 + Vite
- Material-UI pour l'interface
- Recharts pour les graphiques
- Axios pour les appels API

## 🚀 Installation

### Prérequis
- Node.js (v18+)
- PostgreSQL avec les tables Odoo
- Odoo ERP configuré

### 1. Configuration de la base de données

Créez un fichier `.env` dans le dossier `backend/` :

```bash
# Database Configuration
DB_USER=openpg
DB_HOST=localhost
DB_NAME=test
DB_PASSWORD=openpgpwd
DB_PORT=5432

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 2. Installation Backend

```bash
cd backend
npm install
npm run dev
```

### 3. Installation Frontend

```bash
cd frontend/my-app
npm install
npm run dev
```

## 📊 Fonctionnalités

### Dashboard
- **KPIs** : Revenus totaux, ventes par mois, destinations populaires
- **Graphiques** : Graphiques en barres et circulaires avec Recharts
- **Données en temps réel** depuis Odoo

### Gestion des Ventes
- **Liste des commandes** depuis `sale_order`
- **Statuts** : draft, sale, cancel
- **Montants** en MAD (Dirham marocain)
- **CRUD** complet avec authentification

### Gestion des Devis
- **Création/modification** de devis
- **Statuts** et suivi
- **Intégration** avec les commandes Odoo

### Catalogue Produits
- **Affichage** des projets/produits depuis `project_project`
- **Gestion** du catalogue de voyages

### Système d'Alertes
- **Notifications** système
- **Table personnalisée** `alertes`
- **Gestion** des alertes importantes

### Authentification
- **Connexion** avec les utilisateurs Odoo (`res_users`)
- **JWT** pour la sécurité
- **Rôles** et permissions

## 🔧 Configuration

### Variables d'environnement

Copiez `backend/config.env.example` vers `backend/.env` et configurez :

```bash
# Base de données
DB_USER=your_odoo_db_user
DB_HOST=localhost
DB_NAME=your_odoo_database
DB_PASSWORD=your_password
DB_PORT=5432

# Sécurité
JWT_SECRET=your-super-secret-key

# Serveur
PORT=5000
NODE_ENV=development
```

### Tables Odoo utilisées

- `sale_order` : Commandes et devis
- `res_users` : Utilisateurs système
- `project_project` : Produits/voyages
- `alertes` : Notifications (table personnalisée)

## 🛠️ Développement

### Scripts disponibles

**Backend :**
```bash
npm run dev    # Démarrage en mode développement
npm start      # Démarrage en production
```

**Frontend :**
```bash
npm run dev    # Démarrage du serveur de développement
npm run build  # Build de production
npm run preview # Prévisualisation du build
```

### Structure des dossiers

```
├── backend/
│   ├── routes/          # Routes API
│   ├── middleware/      # Middlewares (auth, error handling)
│   ├── models/          # Modèles de données
│   └── server.js        # Point d'entrée
├── frontend/my-app/
│   ├── src/
│   │   ├── components/  # Composants réutilisables
│   │   ├── pages/       # Pages de l'application
│   │   ├── services/    # Services API
│   │   └── hooks/       # Hooks personnalisés
│   └── package.json
└── README.md
```

## 🔒 Sécurité

- **Authentification JWT** avec expiration
- **Validation** des données d'entrée
- **Gestion d'erreurs** centralisée
- **CORS** configuré
- **Variables d'environnement** pour les secrets

## 🐛 Dépannage

### Problèmes courants

1. **Erreur de connexion à la base de données**
   - Vérifiez les credentials dans `.env`
   - Assurez-vous que PostgreSQL est démarré

2. **Erreur d'authentification**
   - Vérifiez que l'utilisateur existe dans `res_users`
   - Le mot de passe doit être hashé avec bcrypt

3. **Erreur CORS**
   - Vérifiez la configuration CORS dans `server.js`
   - Assurez-vous que les ports correspondent

### Logs

Les logs sont disponibles dans la console :
- ✅ Connexions réussies
- ❌ Erreurs d'authentification
- 🚀 Requêtes API
- 📊 Erreurs de base de données

## 📝 Licence

Ce projet est développé pour Marrakech Horizon.

## 🤝 Contribution

Pour contribuer au projet :
1. Fork le repository
2. Créez une branche pour votre fonctionnalité
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

---

**Marrakech Horizon** - Système de gestion d'agence de voyage moderne et sécurisé. 
