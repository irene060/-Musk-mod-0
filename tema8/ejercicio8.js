
const readLine = require("readline-sync");

const numero = Number(readLine.question("Introduce un numero: "));

function esPrimo(num) {

    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

if (esPrimo(numero)) {
    console.log(numero + " es primo.");
} else {
    console.log(numero + " no es primo.");
}
