 
const readLine = require("readline-sync");

const texto = readLine.question("Introduce una secuencia: ");

function secuenciaCorrecta(cadena) {

    let pila = [];

    for (let i = 0; i < cadena.length; i++) {

        let caracter = cadena[i];

        if (caracter === "(" || caracter === "[" || caracter === "{") {
            pila.push(caracter);
        }

        else if (caracter === ")" || caracter === "]" || caracter === "}") {

            if (pila.length === 0) {
                return false;
            }

            let ultimo = pila.pop();

            if (caracter === ")" && ultimo !== "(") {
                return false;
            }

            if (caracter === "]" && ultimo !== "[") {
                return false;
            }

            if (caracter === "}" && ultimo !== "{") {
                return false;
            }
        }
    }

    return pila.length === 0;
}

if (secuenciaCorrecta(texto)) {
    console.log("Secuencia correcta.");
} else {
    console.log("Secuencia incorrecta.");
}
