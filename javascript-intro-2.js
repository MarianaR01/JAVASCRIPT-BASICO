// Operadores y sentencias de control de flujo

// Operadores aritmeticos (+, -, *, /, %)

let op1 = 10;
let op2 = 5;
let op3 = 7;
let op4 =8;

// Realizamos una pregunta logica para saber si el operando 1 (op1) es par

if (op1 % 2 == 0) 
    console.log("El resultado es par");
else 
    console.log("El resultado es impar");

// Operador ==

if (op4 == 8) 
    console.log("Verdadero");
else 
    console.log("Falso");

// Operador de negacion (Evalua si dos valores son desiguales)

if (op1 != 10)
    onsole.log("Verdadero");
else 
    console.log("Falso");

// ------------------------

if (op1 !== 10)
    onsole.log("Verdadero");
else 
    console.log("Falso");

// Segun el dia de la semana mostrar un mensaje

let today;

// El ordinal de la semana 

today = prompt ("Porfa entre el ordinal del dia de la semana", "5");

if (today == 1) {
    console.log("Es Lunes");
} else if (today == 2) {
    console.log("Es Martes");
} else if (today == 3) {
    console.log("Es Miercoles");
} else if (today == 4) {
    console.log("Es Jueves");
} else if (today == 5) {
    console.log("Es Viernes y el cuerpo lo sabe");
} else if (today == 6 || today == 7){
        console.log("Estamos en fin de semana");
} else {
    console.log("Ordinal del dia de la semana incorrecto");
}