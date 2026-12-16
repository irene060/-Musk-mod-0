const readLine = require("readline-sync");

const altura = readLine.question("Introduce la altura del triangulo: ");

for (let i = 1; i <= altura; i++) {

    let fila = "";

    for (let espacios = 1; espacios <= altura - i; espacios++) {
        fila = fila + " ";
    }

    for (let a = 1; a <= (2 * i - 1); a++) {
        fila = fila + "*";
    }

    console.log(fila);
}