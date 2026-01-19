require("dotenv").config({ path: __dirname + "/.env" }); // 🔹 asegúrate que .env se lea
const { Pool } = require("pg");

console.log("Contraseña leída:", process.env.DB_PASSWORD); // Para verificar

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

(async () => {
  try {
    console.log("Intentando conectarse a PostgreSQL...");
    const res = await pool.query("SELECT * FROM peliculas");
    console.log("Películas encontradas:", res.rows);
  } catch (err) {
    console.error("Error de conexión:", err);
  } finally {
    pool.end();
  }
})();
