/**
 * Representa una experiencia educativa.
 *
 * @typedef {Object} Experiencia
 * @property {string} nombre - Nombre de la experiencia educativa.
 * @property {number} creditos - Cantidad de créditos de la experiencia.
 * @property {number} calificacion - Calificación obtenida en la experiencia.
 */

/**
 * Clase que representa a un alumno.
 *
 * Contiene la información básica del alumno, sus experiencias
 * educativas y permite calcular su promedio ponderado.
 *
 * @class Alumno
 */
class Alumno {

    /**
     * Matrícula del alumno.
     *
     * @type {string}
     */
    #matricula;

    /**
     * Nombre completo del alumno.
     *
     * @type {string}
     */
    #nombre;

    /**
     * Lista de experiencias educativas del alumno.
     *
     * @type {Array<Experiencia>}
     */
    #experiencias;

    /**
     * Crea una instancia de la clase Alumno.
     *
     * @param {string} [matricula=""] - Matrícula del alumno.
     * @param {string} [nombre=""] - Nombre completo del alumno.
     * @param {Array<Experiencia>} [experiencias=[]] - Lista de experiencias educativas.
     */
    constructor(matricula = "", nombre = "", experiencias = []) {
        this.#matricula = matricula;
        this.#nombre = nombre;
        this.#experiencias = experiencias;
    }

    /**
     * Obtiene la matrícula del alumno.
     *
     * @returns {string} Matrícula del alumno.
     */
    get matricula() {
        return this.#matricula;
    }

    /**
     * Obtiene el nombre completo del alumno.
     *
     * @returns {string} Nombre completo del alumno.
     */
    get nombre() {
        return this.#nombre;
    }

    /**
     * Obtiene las experiencias educativas del alumno.
     *
     * @returns {Array<Experiencia>} Lista de experiencias educativas.
     */
    get experiencias() {
        return this.#experiencias;
    }

    /**
     * Modifica la matrícula del alumno.
     *
     * @param {string} nMatricula - Nueva matrícula del alumno.
     * @returns {void}
     */
    set matricula(nMatricula) {
        this.#matricula = nMatricula;
    }

    /**
     * Modifica el nombre del alumno.
     *
     * @param {string} nNombre - Nuevo nombre completo del alumno.
     * @returns {void}
     */
    set nombre(nNombre) {
        this.#nombre = nNombre;
    }

    /**
     * Modifica las experiencias educativas del alumno.
     *
     * @param {Array<Experiencia>} nExperiencias - Nueva lista de experiencias educativas.
     * @returns {void}
     */
    set experiencias(nExperiencias) {
        this.#experiencias = nExperiencias;
    }

    /**
     * Calcula el promedio ponderado del alumno.
     *
     * Para obtener el promedio se multiplica la calificación de cada
     * experiencia por sus créditos. Después se suman los resultados
     * y se dividen entre el total de créditos.
     *
     * @returns {number} Promedio ponderado del alumno.
     */
    get promedio() {
        let creditos = 0;
        let suma = 0;

        for (let experiencia of this.#experiencias) {
            suma += experiencia.calificacion * experiencia.creditos;
            creditos += experiencia.creditos;
        }

        return suma / creditos;
    }

    /**
     * Convierte la instancia de Alumno en un objeto.
     *
     * Este método es utilizado automáticamente por JSON.stringify()
     * cuando se convierte una instancia de Alumno a JSON.
     *
     * @returns {Object} Objeto con los datos del alumno.
     */
    toJSON() {
        return {
            matricula: this.#matricula,
            nombre: this.#nombre,
            experiencias: this.#experiencias
        };
    }
}

module.exports = Alumno;
