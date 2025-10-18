// Ejercicio 4: Estadísticas de calificaciones
// Un aprendiz obtuvo las siguientes 4 notas: 4.5, 3.8, 2.9 y 4.0.
// Se debe calcular:
// • La suma de las 4 notas.
// • El promedio.
// • El resultado de la siguiente operación:
// (nota1 + nota2) * (nota3 + nota4) / 2;

// Requerimiento:
// • Declara cada nota como constante.
// • Usa variables para la suma, el promedio y el resultado de la expresión.

const nota1 = 4.5;
const nota2 = 3.8;
const nota3 = 2.9;
const nota4 = 4.0;

let suma = nota1 + nota2 + nota3 + nota4;
let promedio = suma / 4;
let operacion = (nota1 + nota2) * (nota3 + nota4) / 2;

console.log(`Suma de notas: ${suma.toFixed(1)}`);
alert(`Suma de notas: ${suma.toFixed(1)}`);

console.log(`Promedio: ${promedio.toFixed(1)}`);
alert(`Promedio: ${promedio.toFixed(1)}`);

console.log(`Resultado de la operacion: ${operacion.toFixed(1)}`);
alert(`Resultado de la operacion: ${operacion.toFixed(1)}`);