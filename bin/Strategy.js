"use strict"
import {Pokedex} from "./Pokedex.js";
const pokedex  = new Pokedex();
export class Strategy {

    filtrar(input, padre) {
        const listaPokemon = pokedex.cargarLista();
        const inputLower = input.value.toLowerCase();

        const listaFiltrada = listaPokemon.filter((x) => x.nombre.toLowerCase().includes(inputLower) || x.tipo.toLowerCase().includes(inputLower));
        padre.innerHTML = "";
        const contPokemon = document.createElement("div");
        contPokemon.className = "contenedorPokemon";
        padre.appendChild(contPokemon);

        listaFiltrada.forEach((pokemon) => {
            let tarjeta = `<div><h4 class="nomPokemon">${pokemon.nombre}</h4>
                        <p>Tipo: ${pokemon.tipo}</p>
                        <p>Nivel: ${pokemon.nivel}</p>
                        <small>Capturado: ${pokemon.fechaCaptura}</small>
</div>`;

            contPokemon.insertAdjacentHTML("beforeend", tarjeta);
        });
    }
}