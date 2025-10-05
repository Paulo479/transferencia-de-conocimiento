
// PASO 1: CONSTANTES 
const PRODUCCION_POR_HORA = 250;
const HORAS_TRABAJO = 8;
const CAPACIDAD_CAJA = 12;

// PASO 2: VARIABLES (Para guardar los resultados de los cálculos)
let totalPiezasFabricadas;
let cajasLlenas;
let piezasSueltas;

// PASO 3: CÁLCULOS

// a) Total de piezas fabricadas
// Fórmula: Producción por hora * Horas de trabajo
totalPiezasFabricadas = PRODUCCION_POR_HORA * HORAS_TRABAJO;

// b) Cuántas cajas de 12 piezas se llenan
// Usamos Math.floor() para numero entero de cajas..
// Fórmula: Math.floor(Total de piezas / Capacidad de caja)
cajasLlenas = Math.floor(totalPiezasFabricadas / CAPACIDAD_CAJA);

// c) Cuántas piezas quedan sueltas
//  operador módulo (%)  nos da el residuo de la división.
// Fórmula: Total de piezas % Capacidad de caja
piezasSueltas = totalPiezasFabricadas % CAPACIDAD_CAJA;

// PASO 4: MOSTRAR RESULTADOS
console.log("--- Resumen de Producción ---");
console.log(`Producción total: ${totalPiezasFabricadas} piezas`);
console.log(`Cajas llenas: ${cajasLlenas} cajas`);
console.log(`Piezas sueltas (residuo): ${piezasSueltas} piezas`);