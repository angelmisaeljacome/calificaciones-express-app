/**
 * Funciones que resuelven peticiones al servidor
 * respecto a los alumnos y sus datos
 */

const Alumno = require("../classes/Alumno");
const alumnoDao = require("../dao/alumnoDao");

//Obtiene todos los alumnos(matriculas solamente)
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

        // Resuelve ante cualquier error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los alumnos registrados"
        });
    }

};

// Obtiene los datos de un alumno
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

        // Resuelve ante cualquier error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los datos del alumno"
        });
    }
};

//Obtiene el promedio de un alumno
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

        // Validacion de existencia de alumno existente
        const alumno = await alumnoDao.obtenerAlumno(matricula);

        // en caso de no haber alumno 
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
                mensaje: `No hay experiencias para calcular promedio`
            });
        }
        
        // Construye un alumno con los datos
        const alumnoConstruido = new Alumno(
            alumno.matricula,
            alumno.nombre,
            alumno.experiencias || [] // En caso de undefined devuelve un arreglo vacio(consistencia de datos)
        );

        // Obtencion del promedio del alumno construido
        const promedio = Number(alumnoConstruido.promedio).toFixed(2);

        // Devuelve el promedio
        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: promedio
        });

        // Resolucion en caso de error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los datos del alumno"
        });
    }
};

// Guarda los datos de un alumno
exports.guardarAlumno = async (req, res) => {
    try {
        const { matricula, nombre } = req.body; // Contruccion variables con parametros de body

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

        // Validacion existente se sobreescribe los datos secundarios(todos excepto matricula)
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
        } else { //Devolucion de creacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno no se pudo agregar"
            });
        }

        // Resolucion en caso de error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al guardar los datos del alumno"
        });
    }
};

// Elimina un alumno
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
                mensaje: `La matricula no se encuentra registrada`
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
        } else { //Devolucion de eliminacion fallida
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno no se pudo eliminar"
            });
        }

        // Resolucion en caso de error
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar el alumno"
        });
    }
};