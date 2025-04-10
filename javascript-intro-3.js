/* Cuando hay qye evaluar varias condiciones con una sentencia if - else, es mas eficiente utilizar la 
sentencia SWITCH CASE */

const weekDay = prompt ("Entre el dia de la semana", "viernes");

switch (weekDay) {
    case "lunes":
            console.log("Hoy es lunes");
        break;

    case "martes":
        console.log("Hoy es martes");
    break;

    case "miercoles":
        console.log("Hoy es miercoles");
    break;

    case "jueves":
        console.log("Hoy es jueves");
    break;

    case "viernes":
        console.log("Hoy es viernes");
    break;

    case "sabado":
        case"domingo":
        console.log("Hoy es fin de semana");
    break;

    default:
        console.log("Dia de la semana incorrecto");
        break;
}