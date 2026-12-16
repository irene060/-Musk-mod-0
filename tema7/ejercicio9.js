const readLine = require("readline-sync");

const n = readLine.question("Introduce el tamano de la matriz cuadrada: ");
const entrada = parseInt(n);

function Multiplicacion(n) {
    const matriz = [];

    for (let i = 0; i < n; i++) {
        matriz[i] = [];
        for (let j = 0; j < n; j++) {
           
            matriz[i][j] = i * j;
        }
    }

    return matriz;}


console.log(Multiplicacion(n));
