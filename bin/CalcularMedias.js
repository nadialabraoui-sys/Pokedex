"use strict";

export class CalcularMedias {
  mediaPokemonFuego() {
    let listaPokemon = JSON.parse(localStorage.getItem("pokemon")) || [];
    let cantidad = 0;
    let media = 0.0;
      listaPokemon.forEach((pokemon) => {
          if (pokemon.tipo.toLowerCase() === "fuego") {
              media = media + parseFloat(pokemon.nivel);
              cantidad++;
          }
      });

      return parseFloat(media / cantidad) || "No hay datos";
  }

  mediaPokemonPlanta() {
    let listaPokemon = JSON.parse(localStorage.getItem("pokemon")) || [];
    let cantidad = 0;
    let media = 0.0;
    listaPokemon.forEach((pokemon) => {
      if (pokemon.tipo.toLowerCase() === "planta") {
        media = media + parseFloat(pokemon.nivel);
        cantidad++;
      }
    });
    return parseFloat(media / cantidad) || "No hay datos";
  }

  mediaPokemonAgua() {
    let listaPokemon = JSON.parse(localStorage.getItem("pokemon")) || [];
    let cantidad = 0;
    let media = parseFloat(0);

    listaPokemon.forEach((pokemon) => {
      let pokemonTipo = pokemon.tipo;
      if (pokemonTipo.toLowerCase() === "agua") {
        media = media + parseFloat(pokemon.nivel);
        cantidad++;
      }
    });

      return parseFloat(media / cantidad) || "No hay datos";
  }
}
