"use strict";
import {Strategy} from "./Strategy.js";
import { CalcularMedias } from "./CalcularMedias.js";
import { DOMfacade } from "./DOMfacade.js";
import { Pokedex } from "./Pokedex.js";

const formulario = document.getElementById("formulario");
const pokedex = new Pokedex();
const facade = new DOMfacade();
const filtro = new Strategy();
const contTarjetas = document.getElementById("contLista");



facade.generarEstadisticasFuego();
facade.generarEstadisticasAgua();
facade.generarEstadisticasPlanta();

if (JSON.parse(localStorage.getItem("pokemon"))) {
    facade.mostrarPokemon(contTarjetas);
}

const buscador = document.getElementById("buscador");

buscador.addEventListener("input", (e) =>{
    if(buscador.value === ""){
        facade.mostrarPokemon(contTarjetas);
    }else{
        filtro.filtrar(buscador, contTarjetas);
    }


});


formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const tipo = document.getElementById("tipo").value;
  const nivel = document.getElementById("nivel").value;

  pokedex.guardarPokemon(nombre, tipo, nivel);
  facade.mostrarPokemon(contTarjetas);

});

const btnEstadisticas = document.getElementById("btnGenerar");

btnEstadisticas.addEventListener("click", (event) => {
  facade.generarEstadisticasFuego();
  facade.generarEstadisticasPlanta();
  facade.generarEstadisticasAgua();
});

const btnBorrar = document.getElementById("btnBorrar");

btnBorrar.addEventListener("click", (event) => {
  localStorage.clear();
  facade.mostrarPokemon(contTarjetas);
});



