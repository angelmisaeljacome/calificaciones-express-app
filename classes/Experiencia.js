/**
 * Clase que representa una experiencia educativa.
 *
 * Contiene el nombre de la experiencia, la cantidad de créditos
 * y la calificación obtenida por el alumno.
 *
 * @class Experiencia
 */
class Experiencia {

    /**
     * Nombre de la experiencia educativa.
     *
     * @type {string}
     */
    #nombre;

    /**
     * Cantidad de créditos de la experiencia educativa.
     *
     * @type {number|null}
     */
    #creditos;

    /**
     * Calificación obtenida en la experiencia educativa.
     *
     * @type {number|null}
     */
    #calificacion;

    /**
     * Crea una instancia de la clase Experiencia.
     *
     * @param {string} [nombre=""] - Nombre de la experiencia educativa.
     * @param {number|null} [creditos=null] - Cantidad de créditos.
     * @param {number|null} [calificacion=null] - Calificación obtenida.
     */
    constructor(nombre = "", creditos = null, calificacion = null) {
        this.#nombre = nombre;
        this.#creditos = creditos;
        this.#calificacion = calificacion;
    }

    /**
     * Obtiene el nombre de la experiencia educativa.
     *
     * @returns {string} Nombre de la experiencia educativa.
     */
    get nombre() {
        return this.#nombre;
    }

    /**
     * Obtiene la cantidad de créditos de la experiencia.
     *
     * @returns {number|null} Cantidad de créditos.
     */
    get creditos() {
        return this.#creditos;
    }

    /**
     * Obtiene la calificación de la experiencia.
     *
     * @returns {number|null} Calificación obtenida.
     */
    get calificacion() {
        return this.#calificacion;
    }

    /**
     * Modifica el nombre de la experiencia educativa.
     *
     * @param {string} nNombre - Nuevo nombre de la experiencia.
     * @returns {void}
     */
    set nombre(nNombre) {
        this.#nombre = nNombre;
    }

    /**
     * Modifica la cantidad de créditos de la experiencia.
     *
     * @param {number|null} nCreditos - Nueva cantidad de créditos.
     * @returns {void}
     */
    set creditos(nCreditos) {
        this.#creditos = nCreditos;
    }

    /**
     * Modifica la calificación de la experiencia.
     *
     * @param {number|null} nCalificacion - Nueva calificación.
     * @returns {void}
     */
    set calificacion(nCalificacion) {
        this.#calificacion = nCalificacion;
    }

    /**
     * Convierte la instancia de Experiencia en un objeto.
     *
     * Este método es utilizado automáticamente por JSON.stringify()
     * cuando se convierte una instancia de Experiencia a JSON.
     *
     * @returns {Object} Objeto con los datos de la experiencia.
     */
    toJSON() {
        return {
            nombre: this.#nombre,
            creditos: this.#creditos,
            calificacion: this.#calificacion
        };
    }
}

module.exports = Experiencia;