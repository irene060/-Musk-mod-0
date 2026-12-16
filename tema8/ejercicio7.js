
function quicksort(lista) {
    if (lista.length <= 1) {
        return lista;
    }

    let pivote = lista[lista.length - 1];

    let menores = [];
    let mayores = [];

    for (let i = 0; i < lista.length - 1; i++) {
        if (lista[i] < pivote) {
            menores.push(lista[i]);
        } else {
            mayores.push(lista[i]);
        }
    }

    return [...quicksort(menores), pivote, ...quicksort(mayores)];
}


let numeros = [];

for (let i = 0; i < 100000; i++) {
    numeros.push(Math.floor(Math.random() * 100000));
}


let inicio = Date.now();

numeros = quicksort(numeros);

let fin = Date.now();

let tiempo = (fin - inicio) / 1000;

console.log("El algoritmo quicksort ha tardado " + tiempo + " segundos en ordenar 100000 elementos.");
