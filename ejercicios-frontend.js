/*
  ARCHIVO: ejercicios-frontend.js
  Completá el código de cada ejercicio acá. Guardá y refrescá la página para probar.
  Si no te sale, usá "Ver solución" en la página.
*/

function toggleSolucion(num) {
    var sol = document.getElementById("sol" + num);
    sol.classList.toggle("visible");
}

// ========== Ejercicio 1: Cambiar texto al hacer clic ==========
// Paso 1: Cuando hagan clic en el botón "btnSaludo", tiene que pasar algo
// Paso 2: Escribí: document.getElementById("btnSaludo").onclick = function() {
// Paso 3: Adentro de la función, cambiá el texto que está en "textoSaludo"
// Paso 4: Usá: document.getElementById("textoSaludo").innerHTML = "¡Hola!";
// Paso 5: Cerralo con }; al final


// ========== Ejercicio 2: Mostrar lo que escribe el usuario ==========
// Paso 1: Cuando hagan clic en "btnMostrar", tiene que pasar algo
// Paso 2: Guardá en una variable lo que escribieron: document.getElementById("inputNombre").value
// Paso 3: Mostralo en "resultadoNombre": document.getElementById("resultadoNombre").innerHTML = tuVariable;


// ========== Ejercicio 3: Contador ==========
// Paso 1: Creá una variable: var contador = 0;
// Paso 2: Cuando hagan clic en "btnMas": sumale 1 a contador y mostralo en "valorContador"
// Paso 3: Cuando hagan clic en "btnMenos": restale 1 a contador y mostralo en "valorContador"
// Para mostrar: document.getElementById("valorContador").innerHTML = contador;


// ========== Ejercicio 4: Mostrar u ocultar ==========
// Paso 1: Creá una variable: var estaVisible = false;
// Paso 2: Cuando hagan clic en "btnToggle", cambiá estaVisible al contrario: estaVisible = !estaVisible;
// Paso 3: Guardá el cuadro: var cuadro = document.getElementById("cuadroOculto");
// Paso 4: Si estaVisible es true, mostralo: cuadro.style.display = "block"
//         Si es false, ocultalo: cuadro.style.display = "none"
// (Podés usar un if o el operador ? :)


// ========== Ejercicio 5: Cambiar color de fondo ==========
// Paso 1: Guardá el cuadro: var cuadro = document.getElementById("cuadroColores");
// Paso 2: Cuando hagan clic en "btnRojo": cuadro.style.backgroundColor = "#F0C8C8";
// Paso 3: Cuando hagan clic en "btnVerde": cuadro.style.backgroundColor = "#C8F0D8";
// Paso 4: Cuando hagan clic en "btnAzul": cuadro.style.backgroundColor = "#C8D8F0";


// ========== Ejercicio 6: Agregar a lista ==========
// Paso 1: Creá una variable: var listaItems = [];
// Paso 2: Cuando hagan clic en "btnAgregar", guardá el texto: document.getElementById("inputItem").value
// Paso 3: Si el texto está vacío (""), no hagas nada: if (texto === "") return;
// Paso 4: Agregalo a la lista: listaItems.push(texto);
// Paso 5: Creá un elemento li: var li = document.createElement("li");
// Paso 6: Poné el texto adentro: li.innerHTML = texto;
// Paso 7: Agregalo a la lista de la página: document.getElementById("listaItems").appendChild(li);
// Paso 8: Vacialo el input: document.getElementById("inputItem").value = "";


// ========== Ejercicio 7: Cambiar clase CSS ==========
// Paso 1: Cuando hagan clic en "opcionA": poné activo en A, sacalo de B, mostrá "A" en "textoOpcion"
// Paso 2: Cuando hagan clic en "opcionB": poné activo en B, sacalo de A, mostrá "B" en "textoOpcion"
// Para agregar clase: elemento.classList.add("activo");
// Para sacar clase: elemento.classList.remove("activo");


// ========== Ejercicio 8: Validar input vacío ==========
// Paso 1: Cuando hagan clic en "btnEnviar", guardá el valor: document.getElementById("inputValidar").value
// Paso 2: Guardá el elemento del mensaje: document.getElementById("mensajeValidar")
// Paso 3: Si valor === "" (está vacío): mostrá "Por favor escribí algo" y mensaje.style.color = "#D08068";
// Paso 4: Si no está vacío: mostrá "¡Gracias!" y mensaje.style.color = "#3D8A5A";
// Usá if y else
