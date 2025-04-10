/* El operador ternario es, en ocasiones, la unica alternativa posible al uso de sentencias if o switch, cuando se
necesita evaluar condiciones y devolver el resultado en el mismo lugar. */

/* Sintaxis del Operador Ternario:
condicion que se evalua ? verdadera : false; 

Ejemplo sencillo: */

const weekDay = "Jueves";

const resultado = weekDay === "Jueves" ? "Hoy es Jueves" : "No es Jueves";

console.log(`El resultado es ${resultado}`);