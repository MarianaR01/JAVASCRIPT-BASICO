// Declaracion de variables en JavaScript

let nombre = 'Mariana';
let edad = 20;
let salario = 4500.50;

// Notacion camel case

let primerApellido ="Ruiz";
let  tieneOrdenador = true;

// Lo que se sugiere es:
// Si consideras que la variable declarada no va a cambiar su valor utilizar const en lugar de let

const segundoApellido = "Giraldo";

// ¿Como mostrar informacion en la pantalla (consola del navegador, por ejemplo), de los resultados del codigo que estamos
// desarrollando?
// Tambien en la terminal si tenemos node js instalado

// La consola (console) es un objeto (todo es un objeto en JavaScript) y los objetos tienen propiedades que los
// caracterizan a las cuales se acceden a traves del operador punto (.)
console.log ("Hola mundo, desde JavaScript");

console.log (`Mi nombre es: ${nombre}, mi primer apellido es: ${primerApellido}, mi segundo apellido es: ${segundoApellido},
mi edad es: ${edad}, mi salario es: ${salario} y ¿Tengo ordenador?: ${tieneOrdenador}`);

// El tipo Array vamos a ver ahora

const coche1 = "Renault";
const coche2 = "Citroen";

/* Array: Es identificador, una variable, que en lugar de hacer referencia a una ubicacion de memoria, hace referencia
a una zona de memoria, donde se almacenan valores del mismo tipo*/

// ¿Como se declara el Array?

const coches = ["Ford", "Ferrari", "Mercedez"];
const coches2 = ["Coches2", "Coches3"];

const numeros = [1, 2, 3, 4];

// ¿Como se accede a los elementos del array?
// Rta. Utilizando un indice, que comienza en el valor cero

console.log (`El primer elemento del array de coches es ${coches[0]}`);

// Modificar un elemento del array de coches

coches[0] = "BMW";

console.log (`El nuevo primer elemento del array es ${coches[0]}`);

/* Funcion (function): Es un bloque (todas las sentencias que estan entre llaves) de sentencias que se declara una vez y
puede ser llamado todas las veces que sea necesario, desde otras partes del codigo.
Cada vez que se tenga que repetir un grupo de sentencias, al menos una vez mas, es una buena practica de programacion
crear una funcion, que tambien nos ayuda a la hora de modificar, darle mantenimiento al codigo.

Existen funciones built-in (incluida en el nucleo (core) del lenguaje javascript), es decir, que no has creado tu, 
el desarrollador, que no sabes ni lo que tienen dentro, pero puedes invocar (llamar) a dicha funcion para que haga su 
trabajo, ejemplo la funcion log() del objeto console que hemos estado utilizando. Cuando las funciones estan dentro de un
objeto se les llama metodo.

Tambien el desarrollador puede crear sus propias funciones, como veremos a continuacion.*/

// Declaramos la funcion

function sumar1() {
    console.log(3+3);
}

// Llamar o invocar a la funcion

sumar1();

function sumar2(operando1, operando2) {
    let resultado = operando1 + operando2;
    console.log(resultado);
}

sumar2(3, 3);

// Funcion que devuelve (retorna) el resultado

function sumar3(op1, op2) {
    return op1 + op2;
}

const result = sumar3(4, 5);

console.log(`Resultado de la invocacion de la funcion sumar3 es ${result}`);

/* Objetos: Creacion de un objeto literal

    ¿Que es un objeto?

    Es una estructura que simula algun objeto de la vida real, y el objetivo es encapsular todo lo que tiene que ver con
    el mismo en un solo sitio. 
    
    Lo que caracteriza al objeto se le llama las propiedades del objeto.

    Y lo que puede hacer el objeto, las acciones que puede llevar a cabo, serian los metodos del objeto, que son funciones
    pero que estan dentro del objeto.
*/

const persona = {
    nombre: "Angelica",
    primerApellido: "Giraldo",
    segundoApellido: "Bonilla",
    nombreCompleto: function() {
        // this es una palabra reservada que hace referencia al objeto mismo
        return this.nombre + " " + this.primerApellido + " " + this.segundoApellido;
    }
};

console.log(persona.nombre);
console.log(persona.primerApellido);
console.log(`Nombre completo de la persona es: ${persona.nombreCompleto()}`);