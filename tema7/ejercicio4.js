const readLine = require("readline-sync"); 
const numeros =  readLine.question("Ingrese una lista de números separados por comas: ");

function calcular(numeros){
    const listaNumeros = numeros.split(",").map(Number);

    let suma = 0;
    
for ( let i = 0; i < listaNumeros.length; i++){
    suma = suma + listaNumeros[i];  
}
const mediaAritmetica = suma / listaNumeros.length;

    return { suma, mediaAritmetica };
    
}

console.log("La suma de los números es: " ,calcular(numeros));