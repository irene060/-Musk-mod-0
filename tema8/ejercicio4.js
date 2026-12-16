
const readLine = require("readline-sync");

const cadena1 = readLine.question("Introduce una palabra: ");
const cadena2 = readLine.question("Introduce otra palabra: ");

function sonAnagramas(cadena1, cadena2) {
    cadena1 = cadena1.replace(/\s/g, "").toLowerCase();
    cadena2 = cadena2.replace(/\s/g, "").toLowerCase();

    if (cadena1.length !== cadena2.length) {
        return false;
    }

    let frecuencias1 = new Map();
    for (let caracter of cadena1) {
        frecuencias1.set(caracter, (frecuencias1.get(caracter) || 0) + 1);
    }

    let frecuencias2 = new Map();
    for (let caracter of cadena2) {
        frecuencias2.set(caracter, (frecuencias2.get(caracter) || 0) + 1);
    }

    for (let [caracter, frecuencia] of frecuencias1) {
        if (frecuencias2.get(caracter) !== frecuencia) {
            return false;
        }
    }

    return true;
}



if (sonAnagramas(cadena1, cadena2)) {
    console.log("Las palabras son anagramas.");
} else {
    console.log("Las palabras no son anagramas.");
}




