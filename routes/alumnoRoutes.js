/**
 * Express router para la gestión de alumnos y sus experiencias.
 * @module routes/alumnos
 * @requires express
 * @requires ../controllers/alumnoController
 * @requires ../controllers/experienciaController
 */

const express = require("express");
const router = express.Router();

const alumnoController = require("../controllers/alumnoController");
const experienciaController = require("../controllers/experienciaController");

/**
 * @name GET /
 * @description Obtiene la lista de todas las matrículas de alumnos.
 */
router.get("/", alumnoController.obtenerMatriculas);

/**
 * @name GET /:matricula
 * @description Obtiene la información general de un alumno por su matrícula.
 */
router.get("/:matricula", alumnoController.obtenerAlumno);

/**
 * @name GET /:matricula/promedio
 * @description Obtiene el promedio académico de un alumno específico.
 */
router.get("/:matricula/promedio", alumnoController.obtenerPromedio);

/**
 * @name POST /
 * @description Registra o guarda un nuevo alumno.
 */
router.post("/", alumnoController.guardarAlumno);

/**
 * @name DELETE /:matricula
 * @description Elimina un alumno del sistema según su matrícula.
 */
router.delete("/:matricula", alumnoController.eliminarAlumno);

/**
 * @name PUT /:matricula/experiencias
 * @description Agrega una nueva experiencia educativa o profesional a un alumno.
 */
router.put("/:matricula/experiencias", experienciaController.agregarExperiencia);

/**
 * @name DELETE /:matricula/experiencias/:experiencia
 * @description Elimina una experiencia específica asignada a un alumno.
 */
router.delete("/:matricula/experiencias/:experiencia", experienciaController.eliminarExperiencia);

module.exports = router;