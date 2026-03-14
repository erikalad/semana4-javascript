/*
  ARCHIVO: script.js
  Este archivo tiene ejemplos SIMPLES de variables en JavaScript.
  Cada ejemplo muestra un tipo distinto de variable.
*/

// ========== EJEMPLO 1: Variable que dice SÍ o NO (true/false) ==========
// Esta variable guarda si estamos conectados o no
var estaConectado = true;

// Cuando la persona hace clic en el botón...
document.getElementById("btnConexion").onclick = function() {
  // Cambiamos el valor: si era true pasa a false, y al revés
  estaConectado = !estaConectado;

  if (estaConectado) {
    document.getElementById("btnConexion").innerHTML = "Conectado";
    document.getElementById("btnConexion").className = "btn";
    document.getElementById("textoEstado").innerHTML = "Conectado";
  } else {
    document.getElementById("btnConexion").innerHTML = "Desconectado";
    document.getElementById("btnConexion").className = "btn desconectado";
    document.getElementById("textoEstado").innerHTML = "Desconectado";
  }
};


// ========== EJEMPLO 2: Variable que dice SÍ o NO (muestra sol o luna) ==========
// true = modo oscuro (luna), false = modo claro (sol)
var esModoOscuro = false;

document.getElementById("btnModo").onclick = function() {
  esModoOscuro = !esModoOscuro;

  if (esModoOscuro) {
    document.getElementById("iconoSol").style.display = "none";
    document.getElementById("iconoLuna").style.display = "block";
    document.getElementById("textoModo").innerHTML = "Oscuro (Luna)";
  } else {
    document.getElementById("iconoSol").style.display = "block";
    document.getElementById("iconoLuna").style.display = "none";
    document.getElementById("textoModo").innerHTML = "Claro (Sol)";
  }
};


// ========== EJEMPLO 3: Variable con un NÚMERO ==========
// Empezamos en cero
var numero = 0;

// Cuando hace clic en el botón +
document.getElementById("btnSumar").onclick = function() {
  numero = numero + 1;
  document.getElementById("valorContador").innerHTML = numero;
};

// Cuando hace clic en el botón -
document.getElementById("btnRestar").onclick = function() {
  numero = numero - 1;
  document.getElementById("valorContador").innerHTML = numero;
};


// ========== EJEMPLO 4: Variable con LISTA de textos ==========
// Lista vacía donde vamos a ir guardando los mensajes
var listaDeMensajes = [];

// Lista de caritas para mostrar
var caritas = ["😊", "🙂", "😄", "🎉", "👍"];

document.getElementById("btnGuardar").onclick = function() {
  var loQueEscribio = document.getElementById("inputMensaje").value;

  // Si no escribió nada, no hacemos nada
  if (loQueEscribio === "") {
    return;
  }

  // Agregamos el mensaje a la lista
  listaDeMensajes.push(loQueEscribio);

  // Elegimos una carita (va rotando)
  var cualCarita = caritas[listaDeMensajes.length % caritas.length];

  // Creamos un cuadradito nuevo (toast) con la carita y el texto
  var contenedor = document.getElementById("toastsContainer");
  var toastNuevo = document.createElement("div");
  toastNuevo.className = "toast";
  toastNuevo.innerHTML = '<span class="toast-carita">' + cualCarita + '</span> ';
  toastNuevo.appendChild(document.createTextNode(loQueEscribio));
  contenedor.appendChild(toastNuevo);

  // Vaciamos el cuadro de texto para que pueda escribir otro
  document.getElementById("inputMensaje").value = "";
};


// ========== EJEMPLO 5: Variable con TEXTO (según lo que elige) ==========
// Guardamos cómo se siente la persona
var comoSeSiente = "feliz";

// Cuando hace clic en una carita
var botonesAnimo = document.querySelectorAll(".opcion-animo");
for (var i = 0; i < botonesAnimo.length; i++) {
  botonesAnimo[i].onclick = function() {
    // Guardamos qué eligió (está en data-animo del botón)
    comoSeSiente = this.getAttribute("data-animo");
    var laCarita = this.getAttribute("data-carita");

    // Mostramos la carita grande y el texto
    document.getElementById("caritaGrande").innerHTML = laCarita;

    var nombres = { "feliz": "Feliz", "bien": "Bien", "regular": "Regular", "mal": "Mal", "muy-mal": "Muy mal" };
    document.getElementById("textoAnimo").innerHTML = nombres[comoSeSiente];

    // Marcamos el botón elegido (verde) y sacamos el verde de los otros
    for (var j = 0; j < botonesAnimo.length; j++) {
      botonesAnimo[j].classList.remove("activo");
    }
    this.classList.add("activo");
  };
}
