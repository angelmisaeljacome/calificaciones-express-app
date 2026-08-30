const express = require("express");
const router = express.Router();

const alumnoController = require("../controllers/alumnoController");

router.get("/", alumnoController.obtenerAlumnos);
router.get("/:matricula", alumnoController.obtenerDatosAlumno);
router.put("/:matricula", alumnoController.agregarExperiencia);
router.post("/", alumnoController.guardarAlumno);
router.delete("/:matricula", alumnoController.eliminarAlumno);
router.delete("/:matricula/experiencias/:experiencia", alumnoController.eliminarExperiencia);

module.exports = router;