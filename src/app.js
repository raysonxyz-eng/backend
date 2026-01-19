// src/app.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const peliculasRoutes = require('./routes/peliculas.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(peliculasRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
