// Ejercico 1: Calculadora de gastos de viaje
// Un grupo de amigos realiza un viaje con los siguientes costos fijos:
// • Transporte: $120.000
// • Alojamiento: $200.000
// • Alimentación: $150.000
// El total debe dividirse en partes iguales entre 4 personas. Además, cada persona entregará $130.000 y se debe calcular el sobrante.

// Requerimiento:
// • Usa constantes para los costos y la cantidad de personas.
// • Usa variables para el total, el aporte individual y el sobrante.

const transporte = 120000;
const alojamiento = 200000;
const alimentacion = 150000;
const personas = 4;
const aportePersn = 130000;

let totalGastos = transporte + alojamiento + alimentacion;
let gastoIndiv = totalGastos / personas;
let sobrante = aportePersn - gastoIndiv;

console.log(`Gasto total del viaje: $${totalGastos}`);
console.log(`Cada persona debe pagar: $${gastoIndiv}`);
console.log(`Sobrante por persona: $${sobrante}`);
alert(`Gasto total del viaje: $${totalGastos}`);
alert(`Cada persona debe pagar: $${gastoIndiv}`);
alert(`Sobrante por persona: $${sobrante}`);
