/**
 * @file Servidor principal Express para la API de gestión de alumnos.
 * @description Configura los middlewares, sirve archivos estáticos e integra las rutas de la API.
 * @module app
 * @requires express
 * @requires ./routes/alumnoRoutes
 */

const express = require("express");
const alumnoRoutes = require("./routes/alumnoRoutes");

const app = express();

/**
 * Middleware para procesar cuerpos de solicitud en formato JSON.
 */
app.use(express.json());

/**
 * Middleware para servir archivos estáticos (frontend UI, assets, etc.).
 */
app.use(express.static("public"));

/**
 * Montaje del enrutador de alumnos en la ruta base de la API.
 * @name /api/alumnos
 * @see module:routes/alumnoRoutes
 */
app.use("/api/alumnos", alumnoRoutes);

/**
 * Puerto de escucha predeterminado del servidor.
 * @type {number}
 */
const PORT = 3000;

/**
 * Inicia el servidor HTTP.
 */
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});