/**
 * Funciones que resuelven peticiones HTTP al servidor
 * relacionadas con las experiencias educativas y sus datos.
 *
 * @module experienciaController
 */

const alumnoDao = require("../dao/alumnoDao");
const experienciaDao = require("../dao/experienciaDao");

/**
 * Agrega una experiencia educativa a un alumno.
 *
 * Valida los datos recibidos, verifica que el alumno exista y comprueba
 * que no exista otra experiencia con el mismo nombre antes de agregarla.
 *
 * @async
 * @function agregarExperiencia
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP indicando si la experiencia fue agregada.
 */
exports.agregarExperiencia = async (req, res) => {
    try {
        // Variables según parámetros del body y de la URL
        const matricula = req.params.matricula;
        const { nombreExp, creditos, calificacion } = req.body;

        // Validación de datos requeridos/obligatorios
        if (!matricula || !nombreExp || !creditos || !calificacion) {
            return res.status(400).json({
                ok: false,
                mensaje: "Todos los datos son obligatorios"
            });
        }

        // Conversión de los valores a números
        const numCreditos = Number(creditos);
        const numCalificacion = Number(calificacion);

        // Validación de los créditos
        if (isNaN(numCreditos) || numCreditos < 1 || numCreditos > 10) {
            return res.status(400).json({
                ok: false,
                mensaje: "Los creditos deben ser entre 1 y 10"
            });
        }

        // Validación de la calificación
        if (isNaN(numCalificacion) ||
            numCalificacion < 6 ||
            numCalificacion > 10) {
            return res.status(400).json({
                ok: false,
                mensaje: "La calificacion debe ser entre 6 y 10"
            });
        }

        // Busca que el alumno exista
        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        // Validación de alumno existente
        if (!alumnoExistente) {
            return res.status(404).json({
                ok: false,
                mensaje: "La matricula no se encuentra registrada"
            });
        }

        // Busca si ya existe una experiencia con el mismo nombre
        const experienciaExistente =
            await experienciaDao.obtenerExperiencia(matricula, nombreExp);

        // Validación de experiencia duplicada
        if (experienciaExistente) {
            // El código HTTP 409 indica un conflicto
            return res.status(409).json({
                ok: false,
                mensaje: "El nombre de la experiencia ya se encuentra registrado"
            });
        }

        // Agrega la experiencia
        const experienciaCreada =
            await experienciaDao.agregarExperiencia(matricula, req.body);

        // Validación de experiencia agregada correctamente
        if (experienciaCreada.ok) {
            return res.status(201).json({
                ok: true,
                mensaje: "Experiencia agregada correctamente"
            });
        } else {
            // Devolución de creación fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Experiencia no se pudo agregar"
            });
        }

    } catch (error) {
        // Resolución en caso de error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al agregar la experiencia"
        });
    }
};

/**
 * Elimina una experiencia educativa correspondiente a un alumno.
 *
 * Verifica que el alumno y la experiencia existan antes de solicitar
 * su eliminación al DAO.
 *
 * @async
 * @function eliminarExperiencia
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP indicando si la experiencia fue eliminada.
 */
exports.eliminarExperiencia = async (req, res) => {
    try {
        // Construcción de variables según parámetros de la petición
        const {
            matricula,
            experiencia: nombreExp
        } = req.params;

        // Validación de datos requeridos/obligatorios
        if (!matricula || !nombreExp) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matricula del alumno y el nombre de la experiencia son obligatorios"
            });
        }

        // Busca que el alumno exista
        const alumnoExistente =
            await alumnoDao.obtenerAlumno(matricula);

        // Validación de alumno existente
        if (!alumnoExistente) {
            return res.status(404).json({
                ok: false,
                mensaje: "La matricula no se encuentra registrada"
            });
        }

        // Busca que la experiencia exista
        const experienciaExistente =
            await experienciaDao.obtenerExperiencia(
                matricula,
                nombreExp
            );

        // Validación de experiencia existente
        if (!experienciaExistente) {
            return res.status(404).json({
                ok: false,
                mensaje: "El nombre de la experiencia no se encuentra registrado"
            });
        }

        // Elimina la experiencia
        const experienciaEliminada =
            await experienciaDao.eliminarExperiencia(
                matricula,
                nombreExp
            );

        // Validación de eliminación correcta
        if (experienciaEliminada.ok) {
            return res.status(200).json({
                ok: true,
                mensaje: "Experiencia eliminada correctamente"
            });
        } else {
            // Devolución de eliminación fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Experiencia no se pudo eliminar"
            });
        }

    } catch (error) {
        // Resolución en caso de error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar la experiencia"
        });
    }
};