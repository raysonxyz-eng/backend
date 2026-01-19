// src/app.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const peliculasRoutes = require('./routes/peliculas.routes');

app.use(cors());
app.use(express.json());

app.use('/api/peliculas', peliculasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
