// Importamos el módulo readline para poder leer datos desde la consola
const readline = require("readline");

// Creamos la interfaz que conecta el teclado (entrada) y la pantalla (salida)
const rl = readline.createInterface({
  input: process.stdin,   // Entrada de datos (lo que el usuario escribe)
  output: process.stdout  // Salida de datos (lo que se muestra en pantalla)
});

// Primera pregunta: pedimos el valor numérico
// Lo que el usuario escriba se guarda en la variable valorInput
rl.question("Ingresa el valor: ", function(valorInput) {

  // Segunda pregunta: pedimos la unidad de origen
  // Lo que el usuario escriba se guarda en la variable from
  rl.question("Unidad origen (C, F, K, m, km, cm): ", function(from) {

    // Tercera pregunta: pedimos la unidad destino
    // Lo que el usuario escriba se guarda en la variable to
    rl.question("Unidad destino (C, F, K, m, km, cm): ", function(to) {

      // try significa: intenta ejecutar este código
      // Si ocurre un error, se irá al catch
      try {

        // Convertimos el valor ingresado (que es texto)
        // a número decimal
        const valor = parseFloat(valorInput);

        // Verificamos si el valor NO es un número
        if (isNaN(valor)) {
          // Si no es número, lanzamos un error manualmente
          throw new Error("Error: valor inválido, digite solo numeros");
        }

        // Creamos un arreglo con las unidades de temperatura
        const tempUnits = ["C", "F", "K"];

        // Creamos un arreglo con las unidades de longitud
        const lengthUnits = ["m", "km", "cm"];

        // Declaramos la variable resultado
        // Aquí se guardará la conversión final
        let resultado;

        // Primero validamos si ambas unidades pertenecen a temperatura
        // includes significa: ¿está dentro del arreglo?
        // && significa: Y (las dos condiciones deben cumplirse)
        if (tempUnits.includes(from) && tempUnits.includes(to)) {

          // Conversión de temperatura

          // === significa comparación estricta (valor y tipo iguales)
          if (from === "C" && to === "F") {
            resultado = (valor * 9/5) + 32;
          } 
          else if (from === "F" && to === "C") {
            resultado = (valor - 32) * 5/9;
          } 
          else if (from === "C" && to === "K") {
            resultado = valor + 273.15;
          }
          else {
            // Si la conversión no está programada
            throw new Error("Error: conversión no soportada");
          }

        } 
        // Si no es temperatura, verificamos si es longitud
        else if (lengthUnits.includes(from) && lengthUnits.includes(to)) {

          // Conversión de longitud
          if (from === "m" && to === "km") {
            resultado = valor / 1000;
          } 
          else if (from === "km" && to === "m") {
            resultado = valor * 1000;
          } 
          else if (from === "cm" && to === "m") {
            resultado = valor / 100;
          }
          else {
            throw new Error("Error: conversión no soportada");
          }

        } 
        else {
          // Si mezclan categorías (ej: C a km) o unidad no válida
          throw new Error("Error: categorías incompatibles o unidad no soportada");
        }

        // Mostramos el resultado
        // toFixed(2) significa mostrar solo 2 decimales
        console.log("Resultado:", resultado.toFixed(2), to);

      } 
      // catch significa: si ocurrió un error en try, captúralo aquí
      catch (error) {
        // Mostramos solo el mensaje del error
        console.log(error.message);
      }

      // Cerramos la interfaz para terminar el programa
      rl.close();

    });

  });

});