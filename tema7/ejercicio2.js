const readLine = require("readline-sync"); 
const radio =  readLine.question("Ingrese el radio del círculo: ");

function calcularArea(radio){
    const area = Math.PI * radio ** 2;
    return area;
}
console.log("El área del círculo es: " + calcularArea(radio));