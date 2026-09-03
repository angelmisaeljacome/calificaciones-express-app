const Alumno = require("../classes/Alumno");
const alumnoDao = require("../dao/alumnoDao");

//Obtiene todos los alumnos
exports.obtenerMatriculas = async (req, res) => {
    try {
        const matriculas = await alumnoDao.obtenerMatriculas();

        if (!matriculas) {
            return res.status(404).json({
                ok: false,
                mensaje: "No se encontraron alumnos registrados",
            });
        }

        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: matriculas
        });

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

        if (!alumno) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontro el alumno con al matricula ${matricula}`
            });
        }

        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: alumno
        });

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
        if (!matricula) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula es obligatoria"
            });
        }

        // busca si hay un alumno con esa matricula
        const alumno = await alumnoDao.obtenerAlumno(matricula);

        // en caso de no haber alumno 
        if (!alumno) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontró el alumno con la matrícula ${matricula}`
            });
        }

        // en caso de que el alumno no tenga experiencias
        if (!alumno.experiencias) {
            return res.status(404).json({
                ok: false,
                mensaje: `No hay experiencias para calcular promedio`
            });
        }

        // construye un alumno con los datos
        const alumnoConstruido = new Alumno(
            alumno.matricula,
            alumno.nombre,
            alumno.experiencias || []
        );

        // obtiene el promedio del alumno construido
        const promedio  = Number(alumnoConstruido.promedio).toFixed(1);

        // regresa el promedio
        return res.status(200).json({
            ok: true,
            mensaje: "Datos encontrados",
            data: promedio
        });

        // en caso de error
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
        const { matricula, nombre } = req.body;

        // Validación de matricula y nombre requeridos/obligatorios
        if (!matricula || !nombre) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula y el nombre son obligatorios"
            });
        }

        // Validacion formato correcto de matricula
        // Formato: S + 8 dígitos
        const formatoMatricula = /^S\d{8}$/;

        if (!formatoMatricula.test(matricula.trim())) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula debe tener el formato S12345678"
            });
        }

        // Validacion existente se sobreescribe los datos secundarios(todos excepto matricula)
        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        if (alumnoExistente) {
            const alumnoActualizado = await alumnoDao.actualizarDatos(req.body);

            if (alumnoActualizado.ok) {
                return res.status(201).json({
                    ok: true,
                    mensaje: "Datos actualizados"
                });
            }
        }

        // Crea el alumno
        const alumnoCreado = await alumnoDao.agregarAlumno(req.body);

        if (alumnoCreado.ok) {
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno agregado correctamente"
            });
        } else {
            return res.status(201).json({
                ok: true,
                mensaje: "Alumno no se pudo agregar"
            });}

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

        // Validación de datos requeridos/obligatorios
        if (!matricula) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matricula del alumno es obligatoria"
            });
        }

        // Validacion alumno existente
        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        if (!alumnoExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `La matricula no se encuentra registrada`
            });
        }

        // Elimina el alumno
        const alumnoEliminado = await alumnoDao.eliminarAlumno(matricula);

        if (alumnoEliminado.ok) {
            return res.status(200).json({
                ok: true,
                mensaje: "Alumno eliminado correctamente"
            });
        }
    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar el alumno"
        });
    }
};