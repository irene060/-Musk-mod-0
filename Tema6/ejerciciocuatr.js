const readLine = require("readline-sync"); 

const num = readLine.question("Introduce un número: "); 

let tabla = 1;
 for (let i = 1; i <= 10; i++){
    tabla = num * i;

console.log(num + " x " + i + " = " +tabla);
}


//console.log(num + " x " + i + " = " + (num * i));
 