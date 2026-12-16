const readLine = require("readline-sync"); 
const radio =  readLine.question("Ingrese el radio del círculo: ");


function calcularCircunferencia(radio){
    const circunferencia = Math.PI * 2 * radio;
    return circunferencia;
}
function calcularArea(radio){
    const area = Math.PI * radio ** 2;
    return area;
}
console.log("La circunferencia del círculo es: " + calcularCircunferencia(radio));
console.log("El área del círculo es: " + calcularArea(radio));