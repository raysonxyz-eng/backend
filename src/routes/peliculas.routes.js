const express = require('express');
const router = express.Router();
const peliculasController = require('../controllers/peliculas.controller');

// Rutas CRUD
router.get('/', peliculasController.getPeliculas);         // Obtener todas
router.get('/:id', peliculasController.getPeliculaById);   // Obtener por ID
router.post('/', peliculasController.createPelicula);      // Crear
router.put('/:id', peliculasController.updatePelicula);    // Actualizar
router.delete('/:id', peliculasController.deletePelicula); // Eliminar

module.exports = router;
