
const readLine = require("readline-sync");

const texto = readLine.question("Introduce una palabra: ");

function invertirPalabra(palabra) {
    let pila = [];

    for (let i = 0; i < palabra.length; i++) {
        pila.push(palabra[i]);
    }
    let invertida = "";

    while (pila.length > 0) {
        invertida += pila.pop();
    }
    return invertida;
}

console.log("La palabra invertida es: " + invertirPalabra(texto));



