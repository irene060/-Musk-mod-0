const readLine = require("readline-sync"); 

const num = readLine.question("Introduce un número: "); 
const num2 = readLine.question("Introduce otro número: "); 
const num3 = readLine.question("Introduce otro número: "); 

if ((num % 2 == 0) && (num2 % 2 ==0) && (num3 % 2 == 0)){
    console.log("Hay 3 numeros pares")
} else if ((num % 2 == 0 && num2 % 2 ==0) || (num % 2 == 0 && num3 % 2 == 0) || (num3 % 2 == 0 && num2 %2 ==0) || (num2 % 2 == 0 && num3 % 2 == 0)){
    console.log("Hay almenos 2 numeros pares")
}else if ((num % 2 == 0) || (num2 % 2 ==0) || (num3 % 2 == 0)){
    console.log("Hay almenos 1 numero par")
}
else{
    console.log("No hay numeros pares")
}