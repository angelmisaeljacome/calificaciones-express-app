const express = require("express");
const router = express.Router();

const alumnoController = require("../controllers/alumnoController");

router.get("/", alumnoController.obtenerMatriculas);
router.get("/:matricula", alumnoController.obtenerDatosAlumno);
router.get("/:matricula/promedio", alumnoController.obtenerPromedio);
router.post("/", alumnoController.guardarAlumno);
router.put("/:matricula/experiencias", alumnoController.agregarExperiencia);
router.delete("/:matricula", alumnoController.eliminarAlumno);
router.delete("/:matricula/experiencias/:experiencia", alumnoController.eliminarExperiencia);

module.exports = router;