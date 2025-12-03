"use strict";

export class Pokedex {
  constructor() {
    if (Pokedex.instance) return Pokedex.instance;
    Pokedex.instance = this;
    this.listaPokemon = JSON.parse(localStorage.getItem("pokemon")) || [];
  }

  guardarPokemon(nombre, tipo, nivel) {
    const pokemon = {
      nombre: nombre,
      tipo: tipo,
      nivel: nivel,
      fechaCaptura: new Date().toLocaleDateString(),
    };

    this.listaPokemon.push(pokemon);
    localStorage.setItem("pokemon", JSON.stringify(this.listaPokemon));
  }


   cargarLista() {
      return JSON.parse(localStorage.getItem("pokemon")) || [];
  }
}
