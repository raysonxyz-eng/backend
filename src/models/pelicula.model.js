const db = require('../db');

const Pelicula = {
  getAll: async () => {
    const result = await db.query('SELECT * FROM peliculas ORDER BY id');
    return result.rows;
  },

  getById: async (id) => {
    const result = await db.query('SELECT * FROM peliculas WHERE id = $1', [id]);
    return result.rows[0];
  },

  create: async ({ titulo, genero, anio, idioma, sinopsis }) => {
    const result = await db.query(
      `INSERT INTO peliculas (titulo, genero, anio, idioma, sinopsis)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [titulo, genero, anio, idioma, sinopsis]
    );
    return result.rows[0];
  },

  update: async (id, { titulo, genero, anio, idioma, sinopsis }) => {
    const result = await db.query(
      `UPDATE peliculas
       SET titulo=$1, genero=$2, anio=$3, idioma=$4, sinopsis=$5
       WHERE id=$6 RETURNING *`,
      [titulo, genero, anio, idioma, sinopsis, id]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    await db.query('DELETE FROM peliculas WHERE id=$1', [id]);
    return { message: `Película con id=${id} eliminada` };
  }
};

module.exports = Pelicula;
