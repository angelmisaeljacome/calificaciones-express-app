const fs = require("fs");
const { XMLParser, XMLBuilder } = require("fast-xml-parser");

const archivo = "./data/alumnos.xml";

// Obtiene un array de matriculas registradas en la BD.
function obtenerMatriculas() {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno'].includes(tagName) // Fuerza a que siempre devuelva arreglos
    });

    // Convertir XML a Objeto de JS
    const resultado = parser.parse(xml);
    const alumnos = resultado.alumnos?.alumno || [];

    // Mapear y devolver únicamente la propiedad 'matricula' de cada alumno
    return alumnos.map(alumno => alumno.matricula) || [];
}

// Obtiene toda la info de un alumno con una determinada matricula
function obtenerAlumno(matricula) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
    });

    // Convertir XML a Objeto de JS
    const resultado = parser.parse(xml);
    const alumnos = resultado.alumnos?.alumno || [];

    const alumnoEncontrado = alumnos.find(alumno => alumno.matricula === matricula);

    return alumnoEncontrado || null;
}

// Obtiene una determinada experiencia
function obtenerExperiencia(matricula, nombreExp) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
    });

    // Convertir XML a Objeto de JS
    const resultado = parser.parse(xml);
    const alumnos = resultado.alumnos?.alumno || [];

    //Encontrar alumno y su experiencia
    const alumnoEncontrado = alumnos.find(alumno => alumno.matricula === matricula);
    const experiencias = alumnoEncontrado.experiencias?.experiencia || [];
    const expEncontrada = experiencias.find(experiencia => experiencia.nombre.toLowerCase() === nombreExp.toLowerCase());

    return expEncontrada || null;
}

// Agrega un nuevo alumno a la BD
function agregarAlumno(alumno) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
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
    }

    // Agregar al arreglo existente
    alumnos.push(nuevoAlumno);
    resultado.alumnos.alumno = alumnos;

    // Convertir el objeto JS de vuelta a formato XML
    const builder = new XMLBuilder({
        format: true, // Formatea el XML
        ignoreAttributes: false
    });

    const nuevoXml = builder.build(resultado);

    // Sobrescribir el archivo XML en disco
    fs.writeFileSync(archivo, nuevoXml, "utf8");

    return { ok: true };
}

// Actualiza los datos
function actualizarDatos(alumno) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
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

    const alumnoExistente = alumnos.find(alumnoIt => alumnoIt.matricula === alumno.matricula);
    alumnoExistente.nombre = alumno.nombre;

    //Guarda a los alumnos excepto al que se quiere actualizar
    const nuevosAlumnos = alumnos.filter(alumnoIt => alumnoIt.matricula !== alumno.matricula);

    // Se pushea el alumno existente
    nuevosAlumnos.push(alumnoExistente);

    //Se convierte el arreglo a una variable leible por xml.
    resultado.alumnos.alumno = nuevosAlumnos;

    // Convertir el objeto JS de vuelta a formato XML
    const builder = new XMLBuilder({
        format: true, // Formatea el XML
        ignoreAttributes: false
    });

    const nuevoXml = builder.build(resultado);

    // Sobrescribir el archivo XML en disco
    fs.writeFileSync(archivo, nuevoXml, "utf8");

    return { ok: true, encontrado: true };
}

// Agrega una experiencia a la BD
function agregarExperiencia(matricula, experiencia) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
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

    //encuentra al alumno
    const alumno = alumnos.find(alumno => alumno.matricula === matricula);

    //Crea la nueva experiencia
    const nuevaExperiencia = {
        nombre: experiencia.nombreExp,
        creditos: Number(experiencia.creditos),
        calificacion: Number(experiencia.calificacion)
    }

    // Si el alumno aun no tiene experiencias se inicializan la etiqueta experiencias,
    // crear la estructura inicial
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

    // Se filtra a los alumnos excepto el actualizable para meter un nuevo con los mismos datos(asi funciona cuando se trata con xml)
    const alumnosFiltrados = alumnos.filter(alumnoIt => alumnoIt.matricula !== matricula);
    alumnosFiltrados.push(alumno);

    // Se asigna a una variable leible para xml la nueva lista de alumnos
    resultado.alumnos.alumno = alumnosFiltrados;

    // Convertir el objeto JS de vuelta a formato XML
    const builder = new XMLBuilder({
        format: true, // Formatea el XML
        ignoreAttributes: false
    });

    const nuevoXml = builder.build(resultado);

    // Sobrescribir el archivo XML en disco
    fs.writeFileSync(archivo, nuevoXml, "utf8");

    return { ok: true, encontrada: true };
}

// Elimina un alumno de la BD
function eliminarAlumno(matricula) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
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

    const alumnosFiltrados = alumnos.filter(alumno => alumno.matricula !== matricula);

    // Modifica el arreglo existente
    resultado.alumnos.alumno = alumnosFiltrados;

    // Convertir el objeto JS de vuelta a formato XML
    const builder = new XMLBuilder({
        format: true, // Formatea el XML
        ignoreAttributes: false
    });

    const nuevoXml = builder.build(resultado);

    // Sobrescribir el archivo XML en disco
    fs.writeFileSync(archivo, nuevoXml, "utf8");

    return { ok: true, encontrado: true };
}

// Elimina una experiencia educativa de un alumno
function eliminarExperiencia(matricula, nombreExp) {
    const xml = fs.readFileSync(archivo, "utf8");

    const parser = new XMLParser({
        ignoreAttributes: false,
        isArray: (tagName) => ['alumno', 'experiencia'].includes(tagName) // Fuerza a que siempre devuelva arreglos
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
    const alumnoEncontrado = alumnos.find(alumno => alumno.matricula === matricula);


    // Si el alumno aun no tiene experiencias se inicializan la etiqueta experiencias,
    // crear la estructura inicial
    if (!alumnoEncontrado.experiencias) {
        alumnoEncontrado.experiencias = {
            experiencia: []
        };
    }
    // Crea el array de experiencias
    const experiencias = alumnoEncontrado.experiencias?.experiencia || [];
    // Se filtran las experiencias excepto la que se quiere eliminar
    const experienciasFiltradas = experiencias.filter(experiencia => experiencia.nombre.toLowerCase() !== nombreExp.toLowerCase());

    //Se modifican las experiencias asignando las nuevas
    alumnoEncontrado.experiencias.experiencia = experienciasFiltradas;

    // Se filtran los alumnos excepto del que se actualizaron experiencias
    const alumnosFiltrados = alumnos.filter(alumnoIt => alumnoIt.matricula !== matricula);

    //Se pushea el alumno actualizado
    alumnosFiltrados.push(alumnoEncontrado);

    //Se convierten a leible para xml
    resultado.alumnos.alumno = alumnosFiltrados;

    // Convertir el objeto JS de vuelta a formato XML
    const builder = new XMLBuilder({
        format: true, // Formatea el XML
        ignoreAttributes: false
    });

    const nuevoXml = builder.build(resultado);

    // Sobrescribir el archivo XML en disco
    fs.writeFileSync(archivo, nuevoXml, "utf8");

    return { ok: true, encontrada: true };
}



module.exports = {
    obtenerMatriculas,
    obtenerAlumno,
    obtenerExperiencia,
    agregarAlumno,
    actualizarDatos,
    agregarExperiencia,
    eliminarAlumno,
    eliminarExperiencia
};