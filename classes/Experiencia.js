class Experiencia {
    #nombre;
    #creditos;
    #calificacion;

    constructor(nombre = "", creditos = null, calificacion = null) {
        this.#nombre = nombre;
        this.#creditos = creditos;
        this.#calificacion = calificacion;
    }

    get nombre() { return this._nombre; }

    get creditos() { return this._creditos }

    get calificacion() { return this._calificacion; }

    set nombre(nNombre) { this._nombre = nNombre; }

    set creditos(nCreditos) { this._creditos = nCreditos; }

    set calificacion(nCalificacion) { this._calificacion = nCalificacion; }
}
module.exports = Experiencia;