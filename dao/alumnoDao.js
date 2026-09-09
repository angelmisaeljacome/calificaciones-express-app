/**
 * Maneja las funciones de comunicación con la base de datos
 * para los datos de los alumnos.
 *
 * @module alumnoDao
 */

const Alumno = require("../classes/Alumno");
const Experiencia = require("../classes/Experiencia");

const fs = require("fs");
const { XMLParser, XMLBuilder } = require("fast-xml-parser");

const archivo = "./data/alumnos.xml";

/**
 * Obtiene un arreglo con las matrículas de los alumnos registrados
 * en la base de datos.
 *
 * @function obtenerMatriculas
 * @returns {Array<string>} Arreglo con las matrículas de los alumnos.
 * @throws {Error} Si ocurre un error al leer o procesar el archivo XML.
 */
function obtenerMatriculas() {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);
        const alumnos = resultado.alumnos?.alumno || [];

        // Mapear y devolver únicamente la propiedad 'matricula' de cada alumno
        return alumnos.map(alumno => alumno.matricula) || [];

    // Resolucion en caso de error
    } catch (error) {
        console.error("Error al obtener matriculas de los alumnos BD:", error);
        throw error;
    }
}

/**
 * Obtiene toda la información de un alumno mediante su matrícula.
 *
 * Busca el alumno en el archivo XML y construye una instancia de
 * la clase Alumno junto con sus experiencias educativas.
 *
 * @function obtenerAlumno
 * @param {string} matricula - Matrícula del alumno que se desea consultar.
 * @returns {Alumno|null} Objeto Alumno encontrado o null si no existe.
 * @throws {Error} Si ocurre un error al leer o procesar el archivo XML.
 */
function obtenerAlumno(matricula) {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);

        // Obtencion alumnos
        const alumnos = resultado.alumnos?.alumno || [];

        // Busqueda alumno
        const alumnoEncontrado = alumnos.find(
            alumno => alumno.matricula === matricula
        );

        // Resolucion en caso de no existir
        if (!alumnoEncontrado) {
            return null;
        }

        // Construccion array de objetos_experiencias
        const experienciasAlumnoConstruido =
            alumnoEncontrado.experiencias?.experiencia.map(
                experienciaIt =>
                    new Experiencia(
                        experienciaIt.nombre,
                        Number(experienciaIt.creditos),
                        Number(experienciaIt.calificacion)
                    )
            );

        // Construccion objeto_alumno con experiencias
        const alumnoConstruido = new Alumno(
            alumnoEncontrado.matricula,
            alumnoEncontrado.nombre,
            experienciasAlumnoConstruido
        );

        return alumnoConstruido || null;

    // Resolucion en caso de error
    } catch (error) {
        console.error("Error al obtener datos del alumno BD:", error);
        throw error;
    }
}

/**
 * Agrega un nuevo alumno a la base de datos.
 *
 * Convierte el contenido del archivo XML a un objeto de JavaScript,
 * agrega el nuevo alumno y posteriormente vuelve a generar el XML.
 *
 * @function agregarAlumno
 * @param {Object} alumno - Objeto que contiene los datos del alumno.
 * @param {string} alumno.matricula - Matrícula del alumno.
 * @param {string} alumno.nombre - Nombre del alumno.
 * @returns {Object} Resultado de la operación.
 * @throws {Error} Si ocurre un error al leer, modificar o escribir el archivo XML.
 */
function agregarAlumno(alumno) {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);

        // Si el XML está vacío o no tiene la estructura,
        // crear la estructura inicial
        if (!resultado.alumnos) {
            resultado.alumnos = {
                alumno: []
            };
        }

        const alumnos = resultado.alumnos?.alumno || [];

        const nuevoAlumno = {
            matricula: alumno.matricula,
            nombre: alumno.nombre
        };

        // Agregar al arreglo existente
        alumnos.push(nuevoAlumno);
        resultado.alumnos.alumno = alumnos;

        // Convertir el objeto JS de vuelta a formato XML
        const builder = new XMLBuilder({
            format: true,
            ignoreAttributes: false
        });

        const nuevoXml = builder.build(resultado);

        // Sobrescribir el archivo XML en disco
        fs.writeFileSync(archivo, nuevoXml, "utf8");

        return { ok: true };

    // Resolucion en caso de error
    } catch (error) {
        console.error("Error al agregar alumno BD:", error);
        throw error;
    }
}

/**
 * Actualiza los datos de un alumno existente.
 *
 * Busca al alumno mediante su matrícula y actualiza su nombre.
 * Posteriormente guarda nuevamente la información en el archivo XML.
 *
 * @function actualizarDatos
 * @param {Object} alumno - Objeto que contiene los datos actualizados.
 * @param {string} alumno.matricula - Matrícula del alumno.
 * @param {string} alumno.nombre - Nuevo nombre del alumno.
 * @returns {Object} Resultado de la actualización.
 * @throws {Error} Si ocurre un error al leer, modificar o escribir el archivo XML.
 */
function actualizarDatos(alumno) {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);

        // Si el XML está vacío o no tiene la estructura,
        // crear la estructura inicial
        if (!resultado.alumnos) {
            resultado.alumnos = {
                alumno: []
            };
        }

        // Obtencion array de alumnos
        const alumnos = resultado.alumnos?.alumno || [];

        // Busqueda alumno
        const alumnoExistente = alumnos.find(
            alumnoIt => alumnoIt.matricula === alumno.matricula
        );

        // Actualizacion datos
        alumnoExistente.nombre = alumno.nombre;

        // Guarda a los alumnos excepto al que se quiere actualizar
        const nuevosAlumnos = alumnos.filter(
            alumnoIt => alumnoIt.matricula !== alumno.matricula
        );

        // Se pushea el alumno existente
        nuevosAlumnos.push(alumnoExistente);

        // Se convierte el arreglo a una variable leible por xml.
        resultado.alumnos.alumno = nuevosAlumnos;

        // Convertir el objeto JS de vuelta a formato XML
        const builder = new XMLBuilder({
            format: true,
            ignoreAttributes: false
        });

        const nuevoXml = builder.build(resultado);

        // Sobrescribir el archivo XML en disco
        fs.writeFileSync(archivo, nuevoXml, "utf8");

        return {
            ok: true,
            encontrado: true
        };

    // Resolucion en caso de error
    } catch (error) {
        console.error("Error al actualizar datos alumno BD:", error);
        throw error;
    }
}

/**
 * Elimina un alumno de la base de datos mediante su matrícula.
 *
 * Busca el alumno indicado y genera nuevamente el archivo XML
 * excluyendo el registro correspondiente.
 *
 * @function eliminarAlumno
 * @param {string} matricula - Matrícula del alumno que se desea eliminar.
 * @returns {Object} Resultado de la eliminación.
 * @throws {Error} Si ocurre un error al leer, modificar o escribir el archivo XML.
 */
function eliminarAlumno(matricula) {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);

        // Si el XML está vacío o no tiene la estructura,
        // crear la estructura inicial
        if (!resultado.alumnos) {
            resultado.alumnos = {
                alumno: []
            };
        }

        // Obtencion array de alumnos
        const alumnos = resultado.alumnos?.alumno || [];

        // Filtracion de alumnos excluyendo al buscado
        const alumnosFiltrados = alumnos.filter(
            alumno => alumno.matricula !== matricula
        );

        // Modifica el arreglo existente
        resultado.alumnos.alumno = alumnosFiltrados;

        // Convertir el objeto JS de vuelta a formato XML
        const builder = new XMLBuilder({
            format: true,
            ignoreAttributes: false
        });

        const nuevoXml = builder.build(resultado);

        // Sobrescribir el archivo XML en disco
        fs.writeFileSync(archivo, nuevoXml, "utf8");

        return {
            ok: true,
            encontrado: true
        };

    // Resolucion en caso de error
    } catch (error) {
        console.error("Error al eliminar alumno BD:", error);
        throw error;
    }
}

module.exports = {
    obtenerMatriculas,
    obtenerAlumno,
    agregarAlumno,
    actualizarDatos,
    eliminarAlumno,
};