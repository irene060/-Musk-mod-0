const readLine = require("readline-sync");

const texto = readLine.question("Introduce un texto: ");

function esPalindromo(texto) {
  
    const textoSinEspacios = texto.split(" ").join("").toLowerCase();
    
   
    let textoInvertido = "";
    for (let i = textoSinEspacios.length - 1; i >= 0; i--) {
        textoInvertido += textoSinEspacios[i];
    }

   
    if (textoSinEspacios === textoInvertido) {
        return "Sí es palíndromo";
    } else {
        return "No es palíndromo";
    }
}

console.log(esPalindromo(texto));