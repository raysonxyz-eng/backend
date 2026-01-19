// src/routes/peliculas.routes.js
const express = require('express');
const router = express.Router();
const { getPeliculas } = require('../controllers/peliculas.controller');

router.get('/api/peliculas', getPeliculas);

module.exports = router;
