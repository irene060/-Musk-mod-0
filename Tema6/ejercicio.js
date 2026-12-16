const readLine = require("readline-sync");
const random = Math.floor(Math.random() * 10) + 1; 
let numero; 
let intentos = 0; 
console.log("He pensado un número del 1 al 10. ¡Intenta adivinarlo!");
do { numero = parseInt(readLine.question("Adivina: ")); 
    intentos++; 
    if (numero !== random) { 
        console.log("¡Fallo!"); 
    } 
} while (numero !== random); 
console.log("¡Correcto! Has necesitado " + intentos + " intentos.");