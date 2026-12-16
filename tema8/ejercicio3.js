const readLine = require("readline-sync"); 
const texto =  readLine.question("Introduce un texto: ");

function caracteres(cadena) {
	let texto1 = cadena.split("");
    let frecuencias = new Map();

  
for (let i = 0; i < texto1.length; i++) {
    let caracter = texto1[i];  
    
     if (frecuencias.has(caracter)) {
            frecuencias.set(caracter, frecuencias.get(caracter) + 1);
        } else {
            frecuencias.set(caracter, 1);
        }
    }

    return frecuencias;
}


console.log(caracteres(texto));


