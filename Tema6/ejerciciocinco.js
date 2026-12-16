const readLine = require("readline-sync"); 
const frase = readLine.question("Introduce una frase: ");

let vocales = 0;

for(let i =0; i < frase.length;i++){
    if (frase[i] == "a" || 
frase[i] == "e" || 
frase[i] == "i" || 
frase[i] == "o" || 
frase[i] == "u" ||
frase[i] == "A" ||
frase[i] == "E" ||
frase[i] == "I" ||
frase[i] == "O" ||
frase[i] == "U"){
vocales++;
}

}
console.log(vocales);
