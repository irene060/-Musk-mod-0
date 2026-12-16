const readLine = require("readline-sync");

const anchura = readLine.question("Introduce la anchura del rectangulo: ");
const altura = readLine.question("Introduce la altura del rectangulo: ");

for (let i = 1; i <= altura; i++) {

    let fila = "";

    for (let a = 1; a <= anchura; a++) {

        if (i == 1 || i == altura || a == 1 || a == anchura) {
            fila = fila + "*";
        } else {
            fila = fila + " ";
        }
    }

    console.log(fila);
}