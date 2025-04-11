/* La sentencia WHILE, a diferencia de la sentencia for, se utiliza cuando no se sabe, a priori, la cantidad de veces que se va a ejecutar un bloque de instrucciones (sentencias)

Ejemplo sencillo: */

let xx = 24;
let yy = 40;

while (xx < yy) {
    // Si la condicion se evalua como verdadera
    console.log("xx todavia es menor que yy");
    --yy;
}

console.log("xx ya no es menor que yy");