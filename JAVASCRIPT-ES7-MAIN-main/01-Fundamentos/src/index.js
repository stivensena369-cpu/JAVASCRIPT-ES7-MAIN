// calculadiora de presupuestos mensual
// * registra ingresos y gastos
// * calcula totales, balance
// * Determina SUPERAVIT que es el saldo de la cuenta individual de vivienda del trabajador,
//  que se utiliza para financiar la compra de una vivienda, construcción o mejora de la misma,
//  o para pagar una hipoteca relacionada con la vivienda.
//  EQUILIBRADO  y DEFICIT

// REQUISITOS FUNCIONALES
// * Crear listas  Ingresos[] y Gastos[] con objetos {concepto, monto}
// * Validar: monto debe ser numero finito > = 0
// * Calcular: totalIngresos, totalGastos, balance
// * Clasificar eStdo segun balance 
// * Mostrar reporte en consola (TABLA + RESUMEN)

"use strict"; // "use strict" es una directiva que se utiliza en JavaScript para activar el modo estricto, 
// lo que ayuda a prevenir errores comunes y mejora la seguridad del código.
//  Al usar "use strict", se aplican reglas más estrictas en la interpretación del código, 
// lo que puede ayudar a detectar errores de manera más temprana y evitar comportamientos inesperados.

/**
 * CONVIERTE A NUMERO Y VALIDA QUE SEA UN NUMERO FINITO MAYOR O IGUAL A CERO
 * lANZA UN ERROR SI LA VALIDACION FALLA
 */

function validar_Monto(monto) {



    //se crea una funcion llamada validar_monto, recibe un parametro llamado monto



    const numero = Number(monto);



    // lo que hace este es convertir  lo que llegue en monto a tipo numero





    if (!Number.isFinite(numero) || numero < 0) 
        
        
/*

Aquí revisa dos cosas:

Number.isFinite(numero)

Verifica que el valor sea un número real válido (no infinito, no algo raro)

numero < 0

Verifica que no sea negativo
Si alguna de esas dos condiciones falla, entra al if.


*/
        
        
        
        { 
        throw new Error("Monto inválido: debe ser un número finito mayor o igual a cero");
    }
    return numero;
} 


/* 

Aquí el programa detiene la ejecución y lanza un error

throw significa lanzar.
Es como decir:

"paila algo está mal, no puedo continuar."


 Si todo está bien:


return numero;


Devuelve el número ya validado para que se pueda usar en cálculos


*/



const ingresos = [
    { concepto: "Salario", monto: 5000000 },
    { concepto: "Freelance", monto: 1500000 },
];


/*

Aquí lo que estamos haciendo es crear una lista llamada ingresos

Dentro de esa lista hay objetos
Cada objeto tiene:

concepto → de dónde viene el dinero

monto → cuánto dinero es

O sea, estamos organizando la información

*/





const gastos = [
    { concepto: "Alquiler", monto: 1200000 },
    { concepto: "Comida", monto: 800000 },
    { concepto: "Transporte", monto: 300000 },
];


/*

Aquí estamos guardando todo lo que gastamos
Es la misma estructura que ingresos, pero ahora representa salidas de plata

*/





function calcularTotal(items) {

/*

Aquí creamos una función que sirve para sumar todos los montos de una lista
El parámetro items puede ser ingresos o gastos
La función es reutilizable

*/

    let total = 0; //Creas una variable acumuladora que empieza en cero ahi se va a ir guardando la suma


    for (const item of items) { // RECORRE CADA ITEM EN LA LISTA DE INGRESOS O GASTOS


        total += validar_Monto(item.monto); // VALIDA CADA MONTO ANTES DE SUMARLO AL TOTAL

        
    }
    return total;
}




const totalIngresos = calcularTotal(ingresos); //aqui llamamos la funcion y le pasamos la losta de ingresos, eso devuelve la suma total de lo que ganamos

const totalGastos = calcularTotal(gastos); // lo mismo pero con gastos

const balance = totalIngresos - totalGastos; // hacemos la resta para saber cuanto queda


// CLASIFICAR ESTADO FINANCIERO

function getEstadoFinanciero(balance) 

//creamos una funcion que recibe el balance


{
    if (balance > 0) {
        return "SUPERAVIT";

        // si el numero es mayo que 0, significa que sobra plata

    } else if (balance === 0) {
        return "EQUILIBRADO";

       // si es exacatamente 0 significa que quedamos justos

    } else {
        return "DEFICIT";

        // pero si no es mayo o igual que 0 entonces es negativo
    }
}


// y pues devuelve un texto segun el numero



function recomendacion(estado)

{



    switch // switch sirve para evaluar varios casos posibles
    
    
    (estado) {
        case "SUPERAVIT":
            return "¡Buen trabajo! Considera ahorrar o invertir el excedente.";
        case "EQUILIBRADO":
            return "Estás en equilibrio, pero revisa tus gastos para mejorar tu situación.";
        case "DEFICIT":
            return "Revisa tus gastos y busca formas de reducirlos o aumentar tus ingresos.";
        default:
            return "";
    }
}




console.table(ingresos); // muestra la lista en en formato tabla en la consola, es solo para que se vea mas ordenado
console.table(gastos);






console.group ("Resumen Financiero"); 

console.log(`Total Ingresos: ${totalIngresos}`);

console.log(`Total Gastos: ${totalGastos}`);

console.log(`Balance: ${balance}`);

console.log(`Estado Financiero: ${getEstadoFinanciero(balance)}`);

console.log(`Recomendación: ${recomendacion(getEstadoFinanciero(balance))}`);

console.groupEnd();