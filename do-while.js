/* do - while se debe utilizar cuando necesitamos que se ejecuten un grupo de sentencias al menos una vez aunque la condicion ya no se cumpla, porque la condicion se evalua al final */

let x = 20;

let texto = "";

do {
    texto += "a";
} while (x != 20);

console.log(`El texto tiene el valor de: ${texto}`);