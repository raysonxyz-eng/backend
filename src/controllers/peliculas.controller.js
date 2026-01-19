// src/controllers/peliculas.controller.js
const pool = require('../db');

const getPeliculas = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM peliculas');
    res.json(result.rows);
  } catch (err) {
    console.error('Error en getPeliculas:', err);
    res.status(500).json({ error: 'Error al obtener películas' });
  }
};

module.exports = { getPeliculas };
