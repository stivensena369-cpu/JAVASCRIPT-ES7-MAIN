

/*


// formas de declarar funciones en javascript

function sumar(a, b) {
  return a + b;
}

console.log(sumar(5, 3)); // Imprime 8

const multiplicar = function (a, b) {
  return a * b;
};

console.log(multiplicar(5, 3)); // Imprime 15

const clamp = (num, min, max) => {
  return Math.min(Math.max(num, min), max); // clamp a un rango entre min y max
};
console.log(clamp(10, 0, 5)); // Imprime 5 (clamp a 5)

// Parametros por defecto, rest y guard clauses

function greet(name = "Invitado") {
  if (!name.trim())
    // trim elimina espacios en blanco al inicio y al final de la cadena
    return "Hola, Invitado!";
  return `Hola, ${name}!`;
}

console.log(greet()); // Imprime "Hola, Invitado!"
console.log(greet("Alice"));

// Arrays y metodos claves

const numeros = [1, 2, 3, 4, 5];
const cuadrados = numeros.map((num) => num * 2); // map crea un nuevo array con los resultados de la función aplicada a cada elemento
console.log(cuadrados); // Imprime [1, 4, 9, 16, 25]

const expenses = [
  { amount: 50, category: "food" },
  { amount: 20, category: "transport" },
  { amount: 30, category: "food" },
];
// filter 

const foodExpenses = expenses.filter((expense) => expense.category === "food"); 
// filter crea un nuevo array con los elementos que cumplen la condición
console.log(foodExpenses); // Imprime [{ amount: 50, category: "food" }, { amount: 30, category: "food" }]

const totalFoodExpense = foodExpenses.reduce((total, expense) => total + expense.amount, 0);
// reduce acumula un valor a través de los elementos del array, en este caso sumando los montos de los gastos de comida
console.log(totalFoodExpense); // Imprime 80

*/


/*

actividad:

5 ejemplos de map 

5 ejemplos de filter 

5 ejemplos de reduce


*/



// EJEMPLOS MAP
//map → transforma → devuelve array del mismo tamaño



const numeros = [1, 2, 3, 4, 5];

// 1. Multiplicar por 2
console.log(numeros.map(n => n * 2)); // [2, 4, 6, 8, 10]

// 2. Sumar 1 a cada número
console.log(numeros.map(n => n + 1)); // [2, 3, 4, 5, 6]

// 3. Elevar al cuadrado
console.log(numeros.map(n => n ** 2)); // [1, 4, 9, 16, 25]

// 4. Convertir a string
console.log(numeros.map(n =>`Número ${n}` )); // ["Número 1", "Número 2", …]


// 5. Convertir a boolean (mayor que 3)
console.log(numeros.map(n => n > 3)); // [false, false, false, true, true]



//EJEMPLOS .FILTER
//filter → filtra → devuelve solo los elementos que cumplen la condición



const numeros2= [1, 2, 3, 4, 5];

// 1. Números mayores que 3
console.log(numeros2.filter(n => n > 3)); // [4, 5]

// 2. Números pares
console.log(numeros2 .filter(n => n % 2 === 0)); // [2, 4]

// 3. Números menores o iguales a 2
console.log(numeros2.filter(n => n <= 2)); // [1, 2]

// 4. Solo números impares
console.log(numeros2.filter(n => n % 2 !== 0)); // [1, 3, 5]

// 5. Números entre 2 y 4
console.log(numeros2.filter(n => n >= 2 && n <= 4)); // [2, 3, 4]



//ejemplos .REDUCE
//reduce → acumula → devuelve un solo valor



const numeros3
= [1, 2,3, 4, 5]

// 1. Sumar todos
console.log(numeros3.reduce((total, n) => total + n, 0)); // 15

// 2. Multiplicar todos
console.log(numeros3.reduce((total, n) => total * n, 1)); // 120

// 3. Encontrar el mayor
console.log(numeros3.reduce((max, n) => n > max ? n : max, numeros3[0])); // 5

// 4. Crear un string de todos los números
console.log(numeros3
  .reduce((str, n) => str + n + "-", "")); // "1-2-3-4-5-"

// 5. Contar cuántos números son pares
console.log(numeros3
  .reduce((count, n) => n % 2 === 0 ? count + 1 : count, 0)); // 2



// Actividad

//1. Duplicar números con map


const numeros4 = [2, 4, 6, 8, 10]; //creamos una
//  variable y le asignamos una lista

const duplicados = numeros4.map(num4 => num4 * 2); //Creamos una varible
//  y la llamamos duplicados, con map recoremos toda la lista
//y con (num => num * 2); le decimos al programa que la variable num4 la multiplique x2

console.log(duplicados); //aqui simplemente le decimos que nos muestre en la terminal
//la variable duplicados




// 2. Nombres en mayúsculas

const nombres = ["ana", "luis", "marta", "pedro"];

const mayusculas = nombres.map(nombre => nombre.toUpperCase());

//¿Por qué map?

//Porque transformamos cada string

//Convierte texto a MAYUSCULAS

console.log(mayusculas);


// 3. Longitud de palabras

const palabras = ["sol", "computador", "mesa", "javascript"];

const longitudes = palabras.map(palabra => palabra.length);

// que es ? palabra.length - Cuenta cuántas letras tiene

console.log(longitudes);


// 4. Filtrar números pares

const numeros5 = [1,2,3,4,5,6,7,8,9,10];

const pares = numeros5.filter(num => num % 2 === 0);

console.log(pares);


/*

filter - Sirve para quedarse solo con algunos elementos.

num % 2 === 0
→ Verifica si es par.

¿Por qué filter?

Porque queremos seleccionar, no transformar

*/


// 5. Palabras largas

const palabras2 = ["casa", "ventana", "sol", "computadora", "luz"];

const largas = palabras2.filter(palabras2 => palabras2.length > 5);

console.log(largas);


// 6. Estudiantes aprobados

const estudiantes = [
 { nombre: "Ana", nota: 4.5 },
 { nombre: "Luis", nota: 2.8 },
 { nombre: "Marta", nota: 3.7 },
 { nombre: "Carlos", nota: 2.5 }
];

const aprobados = estudiantes.filter(estudiantes => estudiantes.nota >= 3.0);

console.log(aprobados);



// 7. Sumar con reduce

const numeros6 = [5, 10, 15, 20];

const suma = numeros6.reduce((acc, numeros6) => acc + numeros6, 0);

console.log(suma);

// Explicación:

/*

reduce
 Sirve para acumular valores.

acc
 acumulador (va guardando la suma)

0
 valor inicial

 ¿Por qué reduce?

Porque queremos un solo resultado.


*/


// 8. Multiplicar con reduce

const numeros7 = [2, 3, 4];

const producto = numeros7.reduce((acc, numeros7) => acc * numeros7, 1);

console.log(producto);

/*

¿Por qué inicia en 1?

Porque es el neutro de la multiplicación.


*/



// 9. Total de letras

const palabras3 = ["hola", "mundo", "js"];

const total = palabras3.reduce((acc, palabras3) => acc + palabras3.length, 0);

console.log(total);



// 10. Orden ascendente

const numeros8 = [45, 12, 78, 3, 19, 1];

numeros8.sort((a, b) => a - b);

console.log(numeros8);

/*

Explicación:

a - b
→ ordena de menor a mayor

*/

// 11. Orden descendente

numeros8.sort((a, b) => b - a);



// 12. Orden alfabético

const nombres2 = ["Pedro", "Ana", "Luis", "Carlos", "Marta"];

nombres2.sort();

console.log(nombres2);




// 13. Ordenar por precio

const productos = [
 { nombre: "Teclado", precio: 120000 },
 { nombre: "Mouse", precio: 50000 },
 { nombre: "Monitor", precio: 800000 },
 { nombre: "USB", precio: 30000 }
];

productos.sort((a, b) => a.precio - b.precio);

// Usamos a.precio y b.precio 
// porque los elementos son objetos,
//  y necesitamos comparar sus precios, no los objetos completos.

console.log(productos);



//14. Día con switch

let dia = 3;

switch(dia){
  case 1: console.log("Lunes"); break;
  case 2: console.log("Martes"); break;
  case 3: console.log("Miércoles"); break;
  default: console.log("Día no válido");
}

//break evita que el programa siga ejecutando más casos

//default se ejecuta cuando ningún case coincide


// 15. Colores
let color = "rojo";

switch(color){
  case "rojo": console.log("Color de alerta"); break;
  case "verde": console.log("Color de avance"); break;
  default: console.log("Color no reconocido");
}



// switch → mira el valor de una variable y actud segun ella 

// case → es una opción posible


// 16. Tabla del 5

let i = 1;

while(i <= 10){
  console.log(`5 x ${i} = ${5*i}`);
  i++;
}


/*

let → crea una variable

while → repite mientras algo sea verdadero

{} → agrupa el código que se ejecuta

` ` → permite mezclar texto y variables

${} → inserta valores dentro del texto

++ → suma 1

*/



// 17. Cuenta regresiva

let i2 = 10;

while(i2 >= 1){
  console.log(i2);
  i2--;
}

console.log("¡Despegue!");


/*

i-- → resta 1 al contador

while → repite mientras se cumpla la condición

empieza en 10 → baja hasta 1

cuando termina → imprime "¡Despegue!"

*/

// 18. Sumar hasta 100

let suma2 = 0;
let i3 = 1;
let contador = 0;

while(suma2 < 100){
  suma2 += i3;
  console.log(i3);
  i3++;
  contador++;
}

console.log("Suma:", suma2);
console.log("Cantidad:", contador);


// 19. filter + map

const numeros9 = [3, 8, 15, 20, 7, 12, 1, 30];

const resultado = numeros9
  .filter(n => n > 10)
  .map(n => n * 2);

console.log(resultado);


// 20. TODO combinado

const ventas = [
 { producto: "Mouse", cantidad: 3, precio: 50000 },
 { producto: "Teclado", cantidad: 2, precio: 120000 },
 { producto: "Monitor", cantidad: 1, precio: 800000 },
 { producto: "USB", cantidad: 5, precio: 30000 }
];

// 1
const filtrados = ventas.filter(v => v.cantidad >= 2);

// 2
const ordenados = filtrados.sort((a,b) => b.precio - a.precio);

// 3
const frases = ordenados.map(v => 
  `${v.producto} - Total: ${v.cantidad * v.precio}`
);

// 4
const total2 = ventas.reduce((acc, v) => acc + (v.cantidad * v.precio), 0);

console.log(frases);
console.log("Total:", total2);




/*

 1. filter

 Filtra productos con cantidad ≥ 2
 Se usa porque queremos eliminar algunos datos

 2. sort

 Ordena por precio de mayor a menor
 Se usa para organizar los datos

 3. map

 Convierte objetos en textos
 Se usa para transformar datos

 4. reduce

 Suma el total de todas las ventas
 Se usa para obtener un solo resultado

*/











