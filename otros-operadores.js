/* Operadores de auto incremento y auto decremento */

let a = 1;

// Incrementar el valor de la variable a en uno

a++;// a = a + 1;

++a;// a = a + 1;

// RTA. Cuando el operador de aquto incremento o auto decremento esta solito en una sentencia da exactamente igual que se incremente/decremente antes o despues.

function sumar(op1, op2) {
    return op1 + op2;
}

let x = 4, y = 4;

const resultado = sumar(++x, ++y);
console.log("Utilizando el operador de auto incremento antes")
console.log(`X: ${x} y Y: ${y} el resultado es: ${resultado}`);

x = 10;
y = 10;

const resultado2 = sumar(x++, y++);
console.log("Utilizando el operador de auto incremento despues")
console.log(`X: ${x} y Y: ${y} el resultado es: ${resultado2}`);