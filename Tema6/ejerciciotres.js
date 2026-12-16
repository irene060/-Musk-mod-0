const readLine = require("readline-sync");
const num = readLine.questionInt("Introduce un número entero positivo: ");

function factorial(n) {
    if (n < 0) {
        return null;
    }

    if (n === 0 || n === 1) {
        return 1;
    }
    let calculo = 1;
    for (let i = 2; i <= n; i++) {
        calculo *= i;
    }

    return calculo;
}

const resultado = factorial(num);

if (resultado === null) {
    console.log("Error: No se puede calcular el factorial de un número negativo.");
} else {
    console.log(`El factorial de ${num} (${num}!) es: ${resultado}`);
}
