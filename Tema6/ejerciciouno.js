const readLine = require("readline-sync"); 

const num = readLine.question("Introduce un número: "); 

const positivo = ("+"+ num);


if (isNaN(num)) {   
console.log("No has introducido un número"); 

}  else if (num < 0) 
if (num % 2 ==0) {
        console.log("El número es negativo y par");
} else {
    console.log("El número es negativo e impar");
}
else if (num > 0)
if(num % 2 ==0){
    console.log("El numero es par")
}else{
    console.log("el numero es positivo e impar")
}
else if (num == 0){
   
}if (num %2 ==0){
    console.log("El numero es positivo y par")
}else{
    console.log("El numero es negativo y par")
}






