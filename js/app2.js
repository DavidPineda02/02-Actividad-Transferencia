// Ejercicio 2: Conversor de tiempo
// Un aprendiz registró 7.200 segundos de actividad física. Necesita expresarlos en:
// • Minutos.
// • Horas.
// • Días.

// Requerimiento:
// • Usa una constante para los segundos.
// • Declara variables para almacenar las conversiones.

const segundos = 7200;

let minutos = segundos / 60;
let horas = minutos / 60;
let dias = horas / 24;

console.log(`Minutos: ${minutos}`);
alert(`Minutos: ${minutos}`);

console.log(`Horas: ${horas}`);
alert(`Horas: ${horas}`);

console.log(`Días: ${dias.toFixed(3)}`);
alert(`Días: ${dias.toFixed(3)}`);
