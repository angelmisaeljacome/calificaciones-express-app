/**
 * Funciones que resuelven peticiones HTTP al servidor
 * relacionadas con los alumnos y sus datos.
 *
 * @module alumnoController
 */

const Alumno = require("../classes/Alumno");
const alumnoDao = require("../dao/alumnoDao");

/**
 * Obtiene las matrículas de todos los alumnos registrados.
 *
 * @async
 * @function obtenerMatriculas
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP con las matrículas o un mensaje de error.
 */
exports.obtenerMatriculas = async (req, res) => {
    try {
        const matriculas = await alumnoDao.obtenerMatriculas();

        // Verifica existencia de matriculas
        if (!matriculas) {
            return res.status(404).json({
                ok: false,
                mensaje: "No se encontraron alumnos registrados",
            });
        }

        // Devuelve el listado de matriculas almacenadas
        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: matriculas
        });

    } catch (error) {
        // Resuelve ante cualquier error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los alumnos registrados"
        });
    }
};

/**
 * Obtiene los datos de un alumno mediante su matrícula.
 *
 * La matrícula se obtiene de los parámetros de la URL y posteriormente
 * se consulta al DAO para recuperar la información del alumno.
 *
 * @async
 * @function obtenerAlumno
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP con los datos del alumno o un mensaje de error.
 */
exports.obtenerAlumno = async (req, res) => {
    try {
        const matricula = req.params.matricula;

        // Validación de matricula requerida
        if (!matricula) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula es obligatoria"
            });
        }

        const alumno = await alumnoDao.obtenerAlumno(matricula);

        // Validacion de alumno existente en almacenamiento
        if (!alumno) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontro el alumno con al matricula ${matricula}`
            });
        }

        // Devuelve los datos del alumno
        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: alumno
        });

    } catch (error) {
        // Resuelve ante cualquier error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los datos del alumno"
        });
    }
};

/**
 * Obtiene el promedio ponderado de un alumno.
 *
 * Primero verifica que el alumno exista y que tenga experiencias educativas.
 * Posteriormente construye una instancia de la clase Alumno para utilizar
 * su propiedad promedio y realizar el cálculo correspondiente.
 *
 * @async
 * @function obtenerPromedio
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP con el promedio del alumno o un mensaje de error.
 */
exports.obtenerPromedio = async (req, res) => {
    try {
        const matricula = req.params.matricula;

        // Validacion matricula requerida
        if (!matricula) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula es obligatoria"
            });
        }

        // Validacion de existencia de alumno
        const alumno = await alumnoDao.obtenerAlumno(matricula);

        // En caso de no haber alumno
        if (!alumno) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontró el alumno con la matrícula ${matricula}`
            });
        }

        // Validacion de alumno tenga experiencias
        if (!alumno.experiencias || alumno.experiencias.length === 0) {
            return res.status(404).json({
                ok: false,
                mensaje: "No hay experiencias para calcular promedio"
            });
        }

        // Construye un alumno con los datos
        const alumnoConstruido = new Alumno(
            alumno.matricula,
            alumno.nombre,
            alumno.experiencias || []
        );

        // Obtencion del promedio del alumno construido
        const promedio = Number(alumnoConstruido.promedio).toFixed(2);

        // Devuelve el promedio
        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: promedio
        });

    } catch (error) {
        // Resolucion en caso de error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los datos del alumno"
        });
    }
};

/**
 * Guarda los datos de un alumno.
 *
 * Si el alumno ya existe, actualiza sus datos. En caso contrario,
 * crea un nuevo registro en el almacenamiento.
 *
 * @async
 * @function guardarAlumno
 * @param {Object} req - Objeto de petición HTTP con los datos del alumno en el cuerpo.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP indicando si el alumno fue creado o actualizado.
 */
exports.guardarAlumno = async (req, res) => {
    try {
        const { matricula, nombre } = req.body;

        // Validación de matricula y nombre requeridos/obligatorios
        if (!matricula || !nombre) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula y el nombre son obligatorios"
            });
        }

        // Formato: S + 8 dígitos
        const formatoMatricula = /^S\d{8}$/;

        // Validacion formato correcto de matricula
        if (!formatoMatricula.test(matricula.trim())) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula debe tener el formato S12345678"
            });
        }

        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        // Si el alumno existe, se sobreescriben los datos secundarios
        if (alumnoExistente) {
            const alumnoActualizado = await alumnoDao.actualizarDatos(req.body);

            // Validacion actualizacion exitosa
            if (alumnoActualizado.ok) {
                return res.status(201).json({
                    ok: true,
                    mensaje: "Datos actualizados"
                });
            }
        }

        // Creacion de nuevo alumno
        const alumnoCreado = await alumnoDao.agregarAlumno(req.body);

        // Validacion creacion de alumno
        if (alumnoCreado.ok) {
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno agregado correctamente"
            });
        } else {
            // Devolucion de creacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno no se pudo agregar"
            });
        }

    } catch (error) {
        // Resolucion en caso de error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al guardar los datos del alumno"
        });
    }
};

/**
 * Elimina un alumno mediante su matrícula.
 *
 * Primero verifica que la matrícula haya sido proporcionada y que
 * el alumno exista. Después solicita al DAO la eliminación del registro.
 *
 * @async
 * @function eliminarAlumno
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Promise<void>} Respuesta HTTP indicando si el alumno fue eliminado.
 */
exports.eliminarAlumno = async (req, res) => {
    try {
        const matricula = req.params.matricula;

        // Validación de matricula requerida/obligatoria
        if (!matricula) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matricula del alumno es obligatoria"
            });
        }

        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        // Validacion alumno existente
        if (!alumnoExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: "La matricula no se encuentra registrada"
            });
        }

        // Eliminacion de alumno
        const alumnoEliminado = await alumnoDao.eliminarAlumno(matricula);

        // Validacion de eliminacion
        if (alumnoEliminado.ok) {
            return res.status(200).json({
                ok: true,
                mensaje: "Alumno eliminado correctamente"
            });
        } else {
            // Devolucion de eliminacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno no se pudo eliminar"
            });
        }

    } catch (error) {
        // Resolucion en caso de error
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar el alumno"
        });
    }
};