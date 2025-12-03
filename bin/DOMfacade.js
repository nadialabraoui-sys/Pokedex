"use strict";
import { CalcularMedias } from "./CalcularMedias.js";

const medias = new CalcularMedias();
export class DOMfacade {
  //listado de pokemon

  mostrarPokemon(padre) {
    let listaPokemon = JSON.parse(localStorage.getItem("pokemon"));

    padre.innerHTML = "";

    const contPokemon = document.createElement("div");
    contPokemon.className = "contenedorPokemon";
    padre.appendChild(contPokemon);

    listaPokemon.forEach((pokemon) => {
      let tarjeta = `<div>
<h4 class="nomPokemon">${pokemon.nombre}</h4>
                        <p><strong>Tipo:</strong> ${pokemon.tipo}</p>
                        <p><strong>Nivel:</strong> ${pokemon.nivel}</p>
                        <small><strong>Capturado:</strong> ${pokemon.fechaCaptura}</small>
</div>`;

      contPokemon.insertAdjacentHTML("beforeend", tarjeta);
    });
  }

  generarEstadisticasFuego() {
    const contFuego = document.getElementById("idContFuego");

    //crear contenedor y meter titulo

    contFuego.innerHTML = "";

    const nameTitulo = document.createElement("aside");
    nameTitulo.textContent = "🔥Fuego:";

    contFuego.appendChild(nameTitulo);

    const nameEstadistica = document.createElement("aside");
    let media = medias.mediaPokemonFuego();
    nameEstadistica.textContent = media;
    nameEstadistica.className = "titEstadistica";
    contFuego.appendChild(nameEstadistica);
  }

    generarEstadisticasAgua() {
        const contAgua = document.getElementById("idContAgua");

        //crear contenedor y meter titulo

        contAgua.innerHTML = "";

        const nameTitulo = document.createElement("aside");
        nameTitulo.textContent = "💧Agua:";
        contAgua.appendChild(nameTitulo);

        const nameEstadistica = document.createElement("aside");
        let media = medias.mediaPokemonAgua();
        nameEstadistica.textContent = media;

        nameEstadistica.className = "titEstadistica";
        contAgua.appendChild(nameEstadistica);
    }
  generarEstadisticasPlanta() {
    const contPlanta = document.getElementById("idContPlanta");

    //crear contenedor y meter titulo

    contPlanta.innerHTML = "";
      const nameTitulo = document.createElement("aside");
      nameTitulo.textContent = "🌻Planta:";
      contPlanta.appendChild(nameTitulo);

    const nameEstadistica = document.createElement("aside");
    let media = medias.mediaPokemonPlanta();
    nameEstadistica.textContent = media;
    nameEstadistica.className = "titEstadistica";
    contPlanta.appendChild(nameEstadistica);
  }
}
