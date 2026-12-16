const readLine = require("readline-sync");

const texto = readLine.question("Introduce un texto: ");

function textoMatriz(texto) {
    const palabras = texto.split(" ");
    const matriz = [];
    const ancho= 5;

    for (let i = 0; i < palabras.length; i += ancho) {
        
        const fila = palabras.slice(i, i + ancho);
        matriz.push(fila);
    }

    return matriz;
}

console.log(textoMatriz(texto));