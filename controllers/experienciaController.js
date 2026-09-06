/**
 * Funciones que resuelven peticiones al servidor
 * respecto a las experiencias y sus datos
 */

const alumnoDao = require("../dao/alumnoDao");
const experienciaDao = require("../dao/experienciaDao");

// Agrega una experiencia
exports.agregarExperiencia = async (req, res) => {
    try {
        // Variables segun parametros body
        const matricula = req.params.matricula;
        const { nombreExp, creditos, calificacion } = req.body;

        // Validación de datos requeridos/obligatorios(matricula, nombre_Experiencia, creditos, calificacion)
        if (!matricula, !nombreExp || !creditos || !calificacion) {
            return res.status(400).json({
                ok: false,
                mensaje: "Todos los datos son obligatorios"
            });
        }

        //Conversion a numero
        const numCreditos = Number(creditos);
        const numCalificacion = Number(calificacion);

        // Validacion datos logicos al contexto (es numero, creditos 1>10 calificacion 6>10)
        if (isNaN(numCreditos) || numCreditos < 1 || numCreditos > 10) {
            return res.status(400).json({
                ok: false,
                mensaje: "Los creditos deben ser entre 1 y 10"
            });
        }

        if (isNaN(numCalificacion) || numCalificacion < 6 || numCalificacion > 10) {
            return res.status(400).json({
                ok: false,
                mensaje: "La calificacion debe ser entre 6 y 10"
            });
        }

        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        // Validacion alumno existente
        if (!alumnoExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `La matricula no se encuentra registrada`
            });
        }

        // Validacion existente se sobreescribe los datos secundarios(todos excepto matricula)
        const experienciaExistente = await experienciaDao.obtenerExperiencia(matricula, nombreExp);

        // Validacion experiencia con nombre identico existente
        if (experienciaExistente) {
            // El código HTTP 409 indica un Conflicto (duplicado)
            return res.status(409).json({
                ok: false,
                mensaje: `El nombre de la experiencia ya se encuentra registrado`
            });
        }

        // Agrega la experiencia
        const experienciaCreada = experienciaDao.agregarExperiencia(matricula, req.body);

        // Validacion experiencia agregada
        if (experienciaCreada.ok) {
            return res.status(201).json({
                ok: true,
                mensaje: "Experiencia agregada correctamente"
            });
        } else { //Devolucion de creacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Experiencia no se pudo agregar"
            });
        }

        // Resolucion en caso de error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al agregar la experiencia"
        });
    }
};

// Elimina una experiencia correspondiente a un alumno
exports.eliminarExperiencia = async (req, res) => {
    try {
        // Construccion variables segun parametros de peticion
        const { matricula, experiencia: nombreExp } = req.params;

        // Validación de datos requeridos/obligatorios
        if (!matricula || !nombreExp) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matricula del alumno y el nombre de la experiencia son obligatorios"
            });
        }

        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        // Validacion alumno existente
        if (!alumnoExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `La matricula no se encuentra registrada`
            });
        }

        const experienciaExistente = await experienciaDao.obtenerExperiencia(matricula, nombreExp);

        // Validacion experiencia existente
        if (!experienciaExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `El nombre de la experiencia no se encuentra registrado`
            });
        }

        // Elimina la experiencia
        const experienciaEliminada = await experienciaDao.eliminarExperiencia(matricula, nombreExp);

        // Validacion de eliminacion correcta
        if (experienciaEliminada.ok) {
            return res.status(200).json({
                ok: true,
                mensaje: "Experiencia eliminada correctamente"
            });
        } else { //Devolucion de eliminacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Experienca no se pudo eliminar"
            });
        }

        // Resolucion en caso de error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar la experiencia"
        });
    }
};