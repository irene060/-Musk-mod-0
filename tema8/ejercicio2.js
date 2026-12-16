
const readLine = require("readline-sync");

const texto = readLine.question("Array 1: ");
const texto2 = readLine.question("Array 2: ");

let numeros = new Set(texto.split(",").map(Number));
let numeros2 = new Set(texto2.split(",").map(Number));

let repetidos = new Set();

for (let elemento of numeros) {
    if (!numeros2.has(elemento)) {
        repetidos.add(elemento);
    }
}
console.log("La diferencia de ambos conjuntos es: ", [...repetidos]);


