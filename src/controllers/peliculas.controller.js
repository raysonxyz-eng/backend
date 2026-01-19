const pool = require('../db');

// Obtener todas las películas
const getPeliculas = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM peliculas ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Error al obtener películas:", error.message);
        res.status(500).json({ error: "Error al obtener películas" });
    }
};

// Obtener una película por ID
const getPeliculaById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM peliculas WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Película no encontrada" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error al obtener película:", error.message);
        res.status(500).json({ error: "Error al obtener película" });
    }
};

// Crear una película
const createPelicula = async (req, res) => {
    const { titulo, genero, anio, idioma, sinopsis } = req.body;

    // Validaciones
    if (!titulo || !genero || !anio || !idioma || !sinopsis) {
        return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
        const result = await pool.query(
            'INSERT INTO peliculas (titulo, genero, anio, idioma, sinopsis) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [titulo, genero, anio, idioma, sinopsis]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error("Error al crear película:", error.message);
        res.status(500).json({ error: "Error al crear película" });
    }
};

// Actualizar una película
const updatePelicula = async (req, res) => {
    const { id } = req.params;
    const { titulo, genero, anio, idioma, sinopsis } = req.body;

    // Validaciones
    if (!titulo || !genero || !anio || !idioma || !sinopsis) {
        return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
        const result = await pool.query(
            'UPDATE peliculas SET titulo=$1, genero=$2, anio=$3, idioma=$4, sinopsis=$5 WHERE id=$6 RETURNING *',
            [titulo, genero, anio, idioma, sinopsis, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Película no encontrada" });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error al actualizar película:", error.message);
        res.status(500).json({ error: "Error al actualizar película" });
    }
};

// Eliminar una película
const deletePelicula = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM peliculas WHERE id=$1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Película no encontrada" });
        }

        res.status(200).json({ message: "Película eliminada correctamente" });
    } catch (error) {
        console.error("Error al eliminar película:", error.message);
        res.status(500).json({ error: "Error al eliminar película" });
    }
};

module.exports = {
    getPeliculas,
    getPeliculaById,
    createPelicula,
    updatePelicula,
    deletePelicula
};
