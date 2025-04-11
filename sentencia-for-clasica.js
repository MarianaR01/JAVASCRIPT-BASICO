/* Crear un array de numeros, recorrerlo y hallar el promedio de los numeros pares

IMPORTANTE!!!

Conceptos de Contador y Acumulador */

const arrayNumeros = [10, 20, 25, 15, 18, 23, 11, 45, 71];

/* Promedio o media es la sumatoria entre el total */

const totalElementosArray = arrayNumeros.length;
let acumuladorPares = 0;
let totalParesEncontrados = 0;

for (let i = 0; i <= totalElementosArray - 1; i++) {
    if (arrayNumeros[i] % 2 == 0) {
        // Acumular los pares
        // acumuladorPares = acumuladorPares + arrayNumeros[i];
        acumuladorPares += arrayNumeros[i];

        // Llevar la cuenta de los pares
        // totalParesEncontrados = totalParesEncontrados +1;
        totalParesEncontrados++;
    }
}

const promedio = acumuladorPares / totalParesEncontrados;

console.log(`El promedio de los numeros pares es: ${promedio}`);