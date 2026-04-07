"use strict";

export function clamp(value, min, max) {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(min) ||
    !Number.isFinite(max)
  ) {
    throw new TypeError("Todos los argumentos deben ser números finitos.");
  }

  if (min > max ) {

return Math.min(Math.max(value, max,), min);




  }
}

// redondear a digitos decimales

export function roundTo (value, decimals) {

    if (!Number,isFinite(value, decimals)) {

        throw new TypeError("Todos los argumentos deben ser numeros finitos.") ;
    }


    if (decimals < 0) {

        throw new TypeError("Los decimales deben ser un numero no negativo. ") ;

    }


    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    
}

// redondear a digitos decimales






















