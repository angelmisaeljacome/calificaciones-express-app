const alumnoDao = require("../dao/alumnoDao");

//Obtiene todos los alumnos
exports.obtenerAlumnos = async (req, res) => {
    try {

        const alumnos = await alumnoDao.obtenerAlumnos();


        if (!alumnos) {
            return res.status(404).json({
                ok: false,
                mensaje: "No se encontraron alumnos registrados"
            });
        }

        res.json(alumnos);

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

        res.json(alumno);

    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al intentar obtener los datos del alumno"
        });
    }
};

// Guarda los datos de un alumno
exports.agregarAlumno = async (req, res) => {
    try {
        const { matricula, nombre } = req.body;


        // Validación de matricula y nombre requeridos/obligatorios
        if (!matricula || !nombre) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matrícula y el nombre son obligatorios"
            });
        }

        // Validacion existente se sobreescribe los datos secundarios(todos excepto matricula)
        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        if (alumnoExistente) {
            const alumnoActualizado = await alumnoDao.actualizarDatos(matricula, nombre);

            return res.status(201).json({
                ok: true,
                mensaje: `Datos actualizados para ${matricula}`
            });
        }

        // Crea el alumno
        await alumnoDao.agregarAlumno(alumno);

        res.status(201).json({
            ok: true,
            mensaje: "Alumno registrado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al guardar los datos del alumno"
        });
    }
};


// Agrega una experiencia
exports.agregarExperiencia = async (req, res) => {
    try {
        const matricula = req.params.matricula;
        const {nombreExp, creditos, calificacion } = req.body;

        // Validación de datos requeridos/obligatorios
        if (!nombreExp || !creditos || !calificacion) {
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


        // Validacion existente se sobreescribe los datos secundarios(todos excepto matricula)
        const experienciaExistente = await alumnoDao.obtenerExperiencia(matricula, nombreExp);

        if (experienciaExistente) {
            // El código HTTP 409 indica un Conflicto (duplicado)
            return res.status(409).json({
                ok: false,
                mensaje: `El nombre de la experiencia ya se encuentra registrado`
            });
        }

        // Agrega la experiencia
        alumnoDao.agregarExperiencia(matricula, req.body);

        res.status(201).json({
            mensaje: "Experiencia agregada correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al agregar la experiencia"
        });
    }
};

// Elimina un alumno
exports.eliminarExperiencia = async (req, res) => {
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
        await alumnoDao.eliminarAlumno(matricula);

        res.status(200).json({
            ok: true,
            mensaje: "Alumno eliminado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar el alumno"
        });
    }
};

// Elimina una experiencia correspondiente a un alumno
exports.eliminarExperiencia = async (req, res) => {
    try {
        const { matricula, experiencia: nombreExp } = req.params;

        // Validación de datos requeridos/obligatorios
        if (!matricula || !nombreExp) {
            return res.status(400).json({
                ok: false,
                mensaje: "La matricula del alumno y el nombre de la experiencia son obligatorios"
            });
        }

        // Validacion alumno y experiencia existentes
        const alumnoExistente = await alumnoDao.obtenerAlumno(matricula);

        if (!alumnoExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `La matricula no se encuentra registrada`
            });
        }

        const experienciaExistente = await alumnoDao.obtenerExperiencia(matricula, nombreExp);

        if (!experienciaExistente) {
            // El código HTTP 404 indica elemento no encontrado
            return res.status(404).json({
                ok: false,
                mensaje: `El nombre de la experiencia no se encuentra registrado`
            });
        }

        // Elimina la experiencia
        await alumnoDao.eliminarExperiencia(matricula, nombreExp);

        res.status(200).json({
            ok: true,
            mensaje: "Experiencia eliminada correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            mensaje: "Error en el servidor al eliminar la experiencia"
        });
    }
};