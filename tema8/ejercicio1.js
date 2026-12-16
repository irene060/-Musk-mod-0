const readLine = require("readline-sync"); 
const texto =  readLine.question("Introduce un texto: ");

let palabras = texto.toLowerCase().split(/\s+/);

let repetidas = palabras.filter((palabra, index, array) => array.indexOf(palabra) !== index);

let repetidos = new Set(repetidas);

let resultado = "";
for (let palabraUnica of repetidos) {
    resultado += palabraUnica + " "; 
}
console.log( "Las palabras repetidas son: " + resultado);