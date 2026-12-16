const readLine = require("readline-sync"); 
const numero =  readLine.question("Introduce el tamano de la raiz cuadrada: ");
const entrada = parseInt(numero);

function raizCuadrada(entrada){

 const matriz = [];
 let contar = 1;

for (let i = 0; i < entrada; i++) {
        matriz[i] = []; 

        for (let j = 0; j < entrada; j++) {
            matriz[i][j] = contar; 
            contar++;
        }
    }

    return matriz;
}

console.log(raizCuadrada(entrada));