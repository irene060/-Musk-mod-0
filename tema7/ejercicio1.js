const readLine = require("readline-sync"); 
const radio =  readLine.question("Ingrese el radio del círculo: ");

function calcularCircunfeencia(radio){
    const circunferencia = Math.PI * 2 * radio;
    return circunferencia;
}
console.log("La circunferencia del círculo es: " + calcularCircunfeencia(radio));