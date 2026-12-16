const readLine = require("readline-sync");

// Función que pide la matriz o la define para cumplir con el Ejercicio 10
function obtenerMatriz() {
    const entrada = readLine.question("Introduce una matriz de entrada:");

    const numeros = entrada.split(",").map(num => parseInt(num.trim()));
    
    const matriz = [
        [numeros[0], numeros[1], numeros[2]],
        [numeros[3], numeros[4], numeros[5]],
        [numeros[6], numeros[7], numeros[8]]
    ];
    
    return matriz;
}

function Matriz2(matriz) {
    const filas = matriz.length;
    const columnas = matriz[0].length;
    const traspuesta = [];

    for (let j = 0; j < columnas; j++) {
        traspuesta[j] = [];
        for (let i = 0; i < filas; i++) {
            traspuesta[j][i] = matriz[i][j];
        }
    }

    return traspuesta;
}


const matrizOriginal = obtenerMatriz();

console.log("Matriz de entrada:");
console.log(matrizOriginal);


console.log("Matriz traspuesta:");
console.log(Matriz2(matrizOriginal));