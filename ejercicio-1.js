/* Enunciado:

Declarar un array y solicitar los nombres por pantalla, se sugiere utilizar el metodo prompt.
Terminamos de pedir los nombres cuando se oprima la tecla ENTER sin suministrar ningun nombre previamente.

Una vez que tengamos todos los nombres en el array:

1- Recorrer el array y crear un nuevo array con los nombres que contengan la letra "a"
2- Contar cuantos nombres contienen la letra a y tambien mostrarlo por consola*/

// // Declarar el array para guardar los nombres

let nombres = [];
let nombre = "";

// Utilizar un bucle while para seguir pidiendo nombres hasta que el usuario presione ENTER sin escribir nada
while (true) {
  nombre = prompt("Ingresa un nombre (deja el campo vacío y presiona ENTER para finalizar):");
  
  // Si el usuario presiona "Cancelar" (nombre es null) o deja el campo vacío, salimos del bucle
  if (nombre === null || nombre.trim() === "") {
    break;
  }

  // Agregar el nombre al array si no está vacío
  nombres.push(nombre.trim());
}

// Usamos un bucle for para contar cuántos nombres tienen la letra 'a'
let nombresConA = [];
for (let i = 0; i < nombres.length; i++) {
  if (nombres[i].toLowerCase().includes("a")) {
    nombresConA.push(nombres[i]);
  }
}

// Mostramos el resultado en la consola
console.log("Nombres que contienen la letra 'a':", nombresConA);
console.log("Cantidad de nombres con la letra 'a':", nombresConA.length);
