class Experiencia {
    #nombre;
    #creditos;
    #calificacion;

    constructor(nombre = "", creditos = null, calificacion = null) {
        this.#nombre = nombre;
        this.#creditos = creditos;
        this.#calificacion = calificacion;
    }

    get nombre() { return this.#nombre; }

    get creditos() { return this.#creditos }

    get calificacion() { return this.#calificacion; }

    set nombre(nNombre) { this.#nombre = nNombre; }

    set creditos(nCreditos) { this.#creditos = nCreditos; }

    set calificacion(nCalificacion) { this.#calificacion = nCalificacion; }

    // funcion sobreescrita que convierte de objeto clase a Json
    toJSON() {
        return {
            nombre: this.#nombre,
            creditos: this.#creditos,
            calificacion: this.#calificacion
        };
    }
}
module.exports = Experiencia;