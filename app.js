let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto;
let intentos = 1;

function generarNumeroSecreto() {
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles");
        
    } else {

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
  }
}
function asignarTextoElemento(selector, texto) {
    const elementoHTML = document.querySelector(selector);
    if (elementoHTML) {
        elementoHTML.innerText = texto;
    } else {
        console.warn(`No se encontró el elemento con selector: ${selector}`);
    }
}

function verificarIntento() {
    const valorUsuario = parseInt(document.getElementById("valorUsuario").value);

    if (!numeroSecreto) return;

    console.log("Usuario ingresó:", valorUsuario);
    console.log("Número secreto:", numeroSecreto);

    if (valorUsuario === numeroSecreto) {
        asignarTextoElemento("p", `¡Adivinaste el número secreto! Lo hiciste en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (valorUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarcaja();
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "¡Juego del número secreto!");
    asignarTextoElemento("p", `Decime un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

function reiniciarJuego() {
    limpiarcaja();
    condicionesIniciales();
}

function limpiarcaja() {
    let valorCaja = document.querySelector("#valorUsuario");
    valorCaja.value = "";
}

// Iniciar juego
condicionesIniciales();