const readLine = require("readline-sync"); 
let numero;


do{
numero = parseInt( readLine.question("Introduce un numero del 1 al 10: ") ); } 
while (isNaN(numero) || numero > 10);

if (numero == 0){ console.log("Cero")}
else if (numero == 1){
    console.log("Uno")
}else if (numero == -1){
    console.log("Menos uno")
}
else if (numero == 2){
    console.log("Dos")
}else if (numero == -2){
    console.log("Menos dos")
}
else if (numero ==3){
    console.log("Tres")
}else if (numero == -3){    
    console.log("Menos tres")
}
else if (numero ==4){
    console.log("Cuatro")
}else if (numero == -4){
    console.log("Menos cuatro")
}
else if (numero == 5){
    console.log("Cinco")
}else if (numero == -5){
    console.log("Menos cinco")
}
else if (numero == 6){
    console.log("Seis")
}else if (numero == -6){
    console.log("Menos seis")
}else if (numero == -7){
    console.log("Menos siete")
}
else if (numero == 7){
    console.log("Siete")
}
else if (numero == 8){
    console.log("Ocho")
}else if (numero == -8){
    console.log("Menos ocho")
}
else if (numero == 9){
    console.log("Nueve")
}else if (numero == -9){
    console.log("Menos nueve")
}
else if (numero == 10){
    console.log("Diez")
}
else if (numero == -10){    
    console.log("Menos diez")
}
else {
    console.log(numero)
}


