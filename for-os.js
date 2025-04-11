/* La sentencia for-of que es una version mejorada del for clasico se debe de utilizar siempre que no necesites manejar los indices de un array

Para ejemplificar, vamos a crear un array de nombres, recorrerlo y crear un nuevi array con los nombres que tengan mas de cinco caracteres, y finalmente mostrarlo por consola. */

const arrayNombres = ["Jornad", "Alberto", "Maria Angeles", "Diojana", "Eva", "Ivanna", "Jorge", "Jose Luis", "Josue", "Mariana", "Nadia", "Pablo", "Sonia", "Tatiana", "Anaiz"];

const arrayResultante = [];

// Recorrer el array de nombres original

for (const nombre of arrayNombres) {
    // Comprobar si el nombre extraido del array tiene mas de 5 caracteres
    if (nombre.length > 5) {
        // Si se cumplela condicion, almacenamos el nombre en el array resultante
        arrayResultante.push (nombre);
    }
}

// Mostrar por consola el array resultante
console.log("----------------------------Array Resultante de nombres con mas de 5 caracteres--------------");

for (const n of arrayResultante) {
    console.log(`Nombre actual: ${n}`);
}