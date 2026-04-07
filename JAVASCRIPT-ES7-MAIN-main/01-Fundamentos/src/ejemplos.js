"use strict"; 


/*¿Qué hace "use strict";  ?

No permite usar variables sin declararlas.

Evita errores silenciosos.

Hace que JavaScript sea más estricto y seguro. */


const s = "hola mundo";         // string = texto

const n = 42;                   // number = numeros

const b = true;                 // boolean = true o false

let u;                          // undefined = variable sin valor
  
const nu = null;                // null = vacio intencional

const big = 36912151212222991n; // bigint = numeros enteros muy grandes

const sym = Symbol("id");       // symbol = identificador unico

/* 

const es una palabra reservada en JavaScript que se usa para declarar una variable 
cuyo valor no puede cambiar después de asignarlo.

Es decir:

👉 La declaras
👉 Le das un valor
👉 No puedes reasignarla

 */



/* 

typeof

Sirve para saber el tipo:


 */


console.log (typeof s);


/*

Resultado:

string

*/



let nombre = "stiven";
console.log (typeof nombre);


/*

Resultado:

string

*/



//tambien tener algo encuenta, importante

console.log (typeof nu); 

/* da "object" 

porque?

porque null es un error historico del lenguaje.

No lo arreglaron para no romper el codigo viejo
*/




//2 LET VS CONST VS VAR

/* const no permite re asignar, pero con objetos si puedes cambiar propiedades */


 /* 
 
 const x = 10;
x = 20;
console.log (x);

Esto da error, ya qu, ya esta asignada al 10

*/


 const x = 10;
console.log (x);

//aqui todo bien, normal


const apellido = "SANA"; 
console.log (apellido);

//Pero con objetos sí puedes cambiar propiedades:

const obj = { name: "Alice" };
obj.name = "Bob"; 


// permitido


/*Porque no cambias la variable,
cambias lo que hay dentro. 

let

Permite reasignar:

*/


let y = 10;
y = 20;

/*

¿Por qué evitar var?

var tiene scope de función, no de bloque.

Ejemplo:


*/


function demo() {
    if(true) {
        var z = 30;
    }
    console.log(z);
}


/*

Imprime 30.

Con let eso daría error.

Por eso hoy se usa:

const por defecto

let si necesitas cambiar valor


C) Coerción vs Conversión explícita


Coerción (automática)

JavaScript convierte solo.


*/


console.log("5" - 3);


/*

Resultado: 2


Porque convierte "5" en número.


*/

console.log("m" + 3);


/*

Resultado:

"m3"


Porque convierte 3 en string.


*/

console.log(true + 1);


/*

Resultado:

2


Porque true = 1.

Conversión explícita

Tú decides convertir.

Number("12.5");
String(42);
Boolean(1);


Más seguro.
Más profesional.
Menos bugs.


D) === vs ==


==

Convierte tipos antes de comparar.


*/


5 == "5" // true



/*

===

No convierte.

*/


5 === "5" // false




/*

Regla moderna:
👉 Siempre usar ===


E) Operadores Lógicos

*/

// && (AND)





//Devuelve el primer falsy o el último truthy.

true && false // false

 // || (OR)


/*


Devuelve el primer truthy.


*/

0 || "default" // "default"



/*


Porque 0 es falsy.


?? (Nullish coalescing)

Solo considera null o undefined.


 */


const a = null;

console.log(a ?? "default");


/*Resultado:

"default"


Pero:
*/
0 ?? "default"


/*

Resultado:

0


Porque 0 no es null ni undefined.



*/
