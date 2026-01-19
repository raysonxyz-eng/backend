const pool = require("../db");

const getAllPeliculas = async () => {
  const result = await pool.query("SELECT * FROM peliculas");
  return result.rows;
};

module.exports = { getAllPeliculas };
