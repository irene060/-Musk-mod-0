const readLine = require("readline-sync");
function ordenacionBurbuja(lista) {
    let n = lista.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {

            if (lista[j] > lista[j + 1]) {
        
                let list = lista[j];
                lista[j] = lista[j + 1];
                lista[j + 1] = list;
            }
        }
    }

    return lista;
}

let numeros = [];

for (let i = 0; i < 100000; i++) {
    numeros.push(Math.floor(Math.random() * 100000));
}

let inicio = Date.now();

ordenacionBurbuja(numeros);

let fin = Date.now();


let tiempo = (fin - inicio) / 1000;
console.log("El algoritmo bubble sort ha tardado " + tiempo + " segundos en ordenar 100000 elementos");
