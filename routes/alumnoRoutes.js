const express = require("express");
const router = express.Router();

const alumnoController = require("../controllers/alumnoController");
const experienciaController = require("../controllers/experienciaController");

router.get("/", alumnoController.obtenerMatriculas);
router.get("/:matricula", alumnoController.obtenerAlumno);
router.get("/:matricula/promedio", alumnoController.obtenerPromedio);
router.post("/", alumnoController.guardarAlumno);
router.delete("/:matricula", alumnoController.eliminarAlumno);

router.put("/:matricula/experiencias", experienciaController.agregarExperiencia);
router.delete("/:matricula/experiencias/:experiencia", experienciaController.eliminarExperiencia);

module.exports = router;