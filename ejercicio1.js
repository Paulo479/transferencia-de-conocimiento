
// PASO 1: CONSTANTES (no cambian))
const Transporte = 120000;
const Alojamiento = 200000;
const Alimentacion = 150000;
const NUM_PERSONAS = 4;        
const APORTE = 130000;

// PASO 2: VARIABLES 
let totalGastos;
let totalAportes;
let sobrante;

// PASO 3: CÁLCULOS
totalGastos = Transporte + Alojamiento + Alimentacion;
totalAportes = APORTE * NUM_PERSONAS;
sobrante = totalAportes - totalGastos;

// PASO 4: MOSTRAR RESULTADO CON ALERT
alert(`El costo total del viaje es: $${totalGastos}`);
alert(`El dinero total recaudado fue: $${totalAportes}`);
alert(`¡El sobrante que queda es: $${sobrante}!`);