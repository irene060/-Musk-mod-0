const readLine = require("readline-sync");

// Usamos questionInt para asegurar que el usuario introduzca un número entero
const num = readLine.questionInt("Introduce un número entero positivo: ");

function factorial(n) {
    // 1. Validación: los factoriales no existen para números negativos
    if (n < 0) {
        return null;
    }

    // 2. Caso base: el factorial de 0 y 1 es 1
    if (n === 0 || n === 1) {
        return 1;
    }

    // 3. Cálculo acumulativo con operador *=
    let calculo = 1;
    for (let i = 2; i <= n; i++) {
        calculo *= i;
    }

    return calculo;
}

const resultado = factorial(num);

// 4. Salida limpia con template strings y control de errores
if (resultado === null) {
    console.log("Error: No se puede calcular el factorial de un número negativo.");
} else {
    console.log(`El factorial de ${num} (${num}!) es: ${resultado}`);
}