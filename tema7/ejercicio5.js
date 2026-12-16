const readLine = require("readline-sync"); 
const objetos = readLine.question("Introduce una lista de elementos: ");

function contarElementos(objetos) {
    const lista = objetos.split(",");
    const repetidos = [];
    const unicos = [];
    
    for (let i = 0; i < lista.length; i++) {
        const elemento = lista[i];
        
        if (unicos.includes(elemento)) { 
            
   
            if (!repetidos.includes(elemento)) {
                repetidos.push(elemento);
            }
        } else {
            unicos.push(elemento);
        }
    }


    if (repetidos.length === 0) {
        console.log("¡Todos los elementos son únicos!");
    } else {
        console.log("Los elementos repetidos son: " + repetidos.join(", "));
    }
}


contarElementos(objetos);



