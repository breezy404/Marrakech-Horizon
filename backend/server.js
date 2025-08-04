require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/login', require('./routes/auth'));
app.use('/api/test', require('./routes/test'));
app.use('/api/kpi', require('./routes/kpi'));
app.use('/api/ventes', require('./routes/ventes'));
app.use('/api/devis', require('./routes/devis'));
app.use('/api/produits', require('./routes/produits'));
app.use('/api/alertes', require('./routes/alertes'));


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
