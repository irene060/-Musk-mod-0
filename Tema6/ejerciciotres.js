const readLine = require("readline-sync"); 

const num = readLine.question("Introduce un número: "); 
function factorial(n) {
    if (n == 0) {
        return 1;
    } else if (n > 0) {
        let calculo = 1;

        for (let i = 1; i <= n; i++) {
            calculo = calculo * i;
        }

        return calculo;
    }
}

console.log("El número factorial de " + num + " es " + factorial(num));