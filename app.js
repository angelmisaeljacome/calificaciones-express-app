// Importa el framework Express para crear y configurar el servidor
const express = require("express");

// Importa las rutas relacionadas con los alumnos
const alumnoRoutes = require("./routes/alumnoRoutes");

// Crea una instancia de la aplicación de Express
const app = express();


// Middleware que permite al servidor recibir y procesar datos
// enviados en formato JSON dentro de las peticiones HTTP
app.use(express.json());

// Middleware que permite servir archivos estáticos
// (HTML, CSS, JavaScript, imágenes, etc.) desde la carpeta "public"
app.use(express.static("public"));


// Todas las rutas definidas en alumnoRoutes estarán disponibles
// a partir de la dirección:
// http://localhost:3000/api/alumnos
//
// Por ejemplo:
// GET    /api/alumnos
// GET    /api/alumnos/:matricula
// POST   /api/alumnos
// PUT    /api/alumnos/:matricula/experiencias
// DELETE /api/alumnos/:matricula
app.use("/api/alumnos", alumnoRoutes);


// Inicia el servidor y lo pone a escuchar peticiones
// en el puerto 3000
app.listen(3000, () => {

    // Mensaje que se muestra en la consola cuando
    // el servidor se inicia correctamente
    console.log("Servidor en http://localhost:3000");
});
