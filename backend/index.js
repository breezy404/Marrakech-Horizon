
const express = require('express');
const app = express();
const { getAllUsers } = require('./usersController');

app.get('/api/users', getAllUsers);

app.listen(3000, () => {
  console.log('Serveur tourne sur http://localhost:3000');
});
