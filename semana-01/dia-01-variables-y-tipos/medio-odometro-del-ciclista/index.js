// Datos de entrada (se asume que son correctos)
const km = 5.5;
const minutos = 17;

// Constante de conversión
const KM_A_MILLAS = 0.621371;

// Cálculos
const millas = Math.round(km * KM_A_MILLAS * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const velocidadKmH = Math.round((km / (minutos / 60)) * 10) / 10;

// Salida: un único template literal
console.log(
  `Recorrido: 
  ${km} km (${millas} mi) | 
  Duración: 
  ${horas} h ${minutosRestantes} min | 
  Velocidad: 
  ${velocidadKmH} km/h`
);