
const readLine = require("readline-sync");

const texto = readLine.question("Introduce un texto: ");

function parentesisBalanceados(cadena) {

    let contador = 0;

    for (let i = 0; i < cadena.length; i++) {

        if (cadena[i] === "(") {
            contador++;
        }

        if (cadena[i] === ")") {
            contador--;
        }

        if (contador < 0) {
            return false;
        }
    }

    return contador === 0;
}

if (parentesisBalanceados(texto)) {
    console.log("Están balanceados.");
} else {
    console.log("No están balanceados.");
}
