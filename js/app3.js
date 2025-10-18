// Ejercicio 3: Producción de una fábrica
// Una máquina produce 250 piezas por hora.
// En 8 horas de trabajo se necesita calcular:
// • El total de piezas fabricadas.
// • Cuántas cajas de 12 piezas se llenan.
// • Cuántas piezas quedan sueltas.

// Requerimiento:
// • Usa constantes para la producción por hora, las horas trabajadas y la capacidad de las cajas.
// • Usa variables para el total de piezas, cajas llenas y piezas sobrantes.

const producHora = 250;
const horasTrabajadas = 8;
const capacidadCaja = 12;

let totalPiezas = producHora * horasTrabajadas;
let cajasLlenas = Math.floor(totalPiezas / capacidadCaja);
let piezasSobrantes = totalPiezas % capacidadCaja;

console.log(`Total de piezas fabricadas: ${totalPiezas}`);
alert(`Total de piezas fabricadas: ${totalPiezas}`);

console.log(`Cajas llenas: ${cajasLlenas}`);
alert(`Cajas llenas: ${cajasLlenas}`);

console.log(`Piezas sobrantes: ${piezasSobrantes}`);
alert(`Piezas sobrantes: ${piezasSobrantes}`);