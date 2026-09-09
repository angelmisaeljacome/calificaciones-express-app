/**
 * Maneja las funciones de comunicación con la base de datos
 * para los datos de las experiencias educativas.
 *
 * @module experienciaDao
 */

const Experiencia = require("../classes/Experiencia");

const fs = require("fs");
const { XMLParser, XMLBuilder } = require("fast-xml-parser");

const archivo = "./data/alumnos.xml";

/**
 * Agrega una experiencia educativa a un alumno.
 *
 * Busca al alumno mediante su matrícula, crea la nueva experiencia
 * y la agrega al arreglo de experiencias del alumno.
 *
 * @function agregarExperiencia
 * @param {string} matricula - Matrícula del alumno al que se agregará la experiencia.
 * @param {Object} experiencia - Datos de la experiencia educativa.
 * @param {string} experiencia.nombreExp - Nombre de la experiencia educativa.
 * @param {number|string} experiencia.creditos - Cantidad de créditos de la experiencia.
 * @param {number|string} experiencia.calificacion - Calificación obtenida.
 * @returns {Object} Resultado de la operación.
 * @throws {Error} Si ocurre un error al leer, modificar o escribir el archivo XML.
 */
function agregarExperiencia(matricula, experiencia) {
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

        // Lista los alumnos existentes
        const alumnos = resultado.alumnos?.alumno || [];

        // Encuentra al alumno
        const alumno = alumnos.find(
            alumno => alumno.matricula === matricula
        );

        // Crea la nueva experiencia
        const nuevaExperiencia = {
            nombre: experiencia.nombreExp,
            creditos: Number(experiencia.creditos),
            calificacion: Number(experiencia.calificacion)
        };

        // Si el alumno aun no tiene experiencias se inicializa
        // la etiqueta experiencias
        if (!alumno.experiencias) {
            alumno.experiencias = {
                experiencia: []
            };
        }

        // Crea el array de experiencias
        const experiencias = alumno.experiencias?.experiencia || [];

        // Agregar al arreglo existente
        experiencias.push(nuevaExperiencia);
        alumno.experiencias.experiencia = experiencias;

        // Se filtra a los alumnos excepto el actualizable
        // para meter uno nuevo con los mismos datos
        const alumnosFiltrados = alumnos.filter(
            alumnoIt => alumnoIt.matricula !== matricula
        );

        alumnosFiltrados.push(alumno);

        // Se asigna a una variable leible para XML
        // la nueva lista de alumnos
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
            encontrada: true
        };

    } catch (error) {
        console.error("Error al agregar la experiencia BD:", error);
        throw error;
    }
}

/**
 * Elimina una experiencia educativa de un alumno.
 *
 * Busca al alumno mediante su matrícula y elimina la experiencia
 * que coincida con el nombre proporcionado.
 *
 * @function eliminarExperiencia
 * @param {string} matricula - Matrícula del alumno.
 * @param {string} nombreExp - Nombre de la experiencia que se desea eliminar.
 * @returns {Object} Resultado de la operación.
 * @throws {Error} Si ocurre un error al leer, modificar o escribir el archivo XML.
 */
function eliminarExperiencia(matricula, nombreExp) {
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

        // Se obtienen los alumnos
        const alumnos = resultado.alumnos?.alumno || [];

        // Se busca el alumno
        const alumnoEncontrado = alumnos.find(
            alumno => alumno.matricula === matricula
        );

        // Si el alumno aun no tiene experiencias se inicializa
        // la etiqueta experiencias
        if (!alumnoEncontrado.experiencias) {
            alumnoEncontrado.experiencias = {
                experiencia: []
            };
        }

        // Crea el array de experiencias
        const experiencias =
            alumnoEncontrado.experiencias?.experiencia || [];

        // Se filtran las experiencias excepto la que se quiere eliminar
        const experienciasFiltradas = experiencias.filter(
            experiencia =>
                experiencia.nombre.toLowerCase() !== nombreExp.toLowerCase()
        );

        // Se modifican las experiencias asignando las nuevas
        alumnoEncontrado.experiencias.experiencia = experienciasFiltradas;

        // Se filtran los alumnos excepto del que se actualizaron experiencias
        const alumnosFiltrados = alumnos.filter(
            alumnoIt => alumnoIt.matricula !== matricula
        );

        // Se agrega el alumno actualizado
        alumnosFiltrados.push(alumnoEncontrado);

        // Se convierten a una estructura leible para XML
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
            encontrada: true
        };

    } catch (error) {
        console.error("Error al eliminar la experiencia BD:", error);
        throw error;
    }
}

/**
 * Obtiene una determinada experiencia educativa de un alumno.
 *
 * Busca al alumno mediante su matrícula y posteriormente busca
 * la experiencia mediante su nombre.
 *
 * @function obtenerExperiencia
 * @param {string} matricula - Matrícula del alumno.
 * @param {string} nombreExp - Nombre de la experiencia que se desea consultar.
 * @returns {Experiencia|null} Objeto Experiencia encontrado o null si no existe.
 * @throws {Error} Si ocurre un error al leer o procesar el archivo XML.
 */
function obtenerExperiencia(matricula, nombreExp) {
    try {
        const xml = fs.readFileSync(archivo, "utf8");

        const parser = new XMLParser({
            ignoreAttributes: false,
            isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName)
        });

        // Convertir XML a Objeto de JS
        const resultado = parser.parse(xml);

        const alumnos = resultado.alumnos?.alumno || [];

        // Encontrar alumno y su experiencia
        const alumnoEncontrado = alumnos.find(
            alumno => alumno.matricula === matricula
        );

        const experiencias =
            alumnoEncontrado.experiencias?.experiencia || [];

        const expEncontrada = experiencias.find(
            experiencia =>
                experiencia.nombre.toLowerCase() === nombreExp.toLowerCase()
        );

        if (!expEncontrada) {
            return null;
        }

        // Construcción del objeto Experiencia
        const experienciaConstruida = new Experiencia(
            expEncontrada.nombre,
            Number(expEncontrada.creditos),
            Number(expEncontrada.calificacion)
        );

        return experienciaConstruida || null;

    } catch (error) {
        console.error(
            "Error al obtener determinada experiencia BD:",
            error
        );
        throw error;
    }
}

module.exports = {
    agregarExperiencia,
    obtenerExperiencia,
    eliminarExperiencia
};