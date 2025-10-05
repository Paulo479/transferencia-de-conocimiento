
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


// PASO 1: CONSTANTE (Solo el valor de inicio)
const SEGUNDOS_ACTIVIDAD = 7200; 

// PASO 2: VARIABLES (Para guardar los resultados que vamos a calcular)
let minutosTotales;
let horasTotales;
let diasTotales;

// PASO 3: CÁLCULOS
minutosTotales = SEGUNDOS_ACTIVIDAD / 60;   // 7200 / 60 = 120
horasTotales = minutosTotales / 60;         // 120 / 60 = 2
diasTotales = horasTotales / 24;            // 2 / 24 = 0.08333...

// PASO 4: MOSTRAR RESULTADO
alert(`Minutos: ${minutosTotales}`);
alert(`Horas: ${horasTotales}`);
alert(`Días: ${diasTotales}`)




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


// PASO 1: CONSTANTES (Las 4 notas obtenidas)
const NOTA_1 = 4.5;
const NOTA_2 = 3.8;
const NOTA_3 = 2.9;
const NOTA_4 = 4.0;
const CANTIDAD_NOTAS = 4; 

// PASO 2: VARIABLES (Para guardar los resultados calculados)
let sumaNotas;
let promedioNotas;
let resultadoExpresion;

// PASO 3: CÁLCULOS

// a) Suma de las 4 notas
sumaNotas = NOTA_1 + NOTA_2 + NOTA_3 + NOTA_4; // Resultado: 15.2

// b) El Promedio
promedioNotas = sumaNotas / CANTIDAD_NOTAS; // Resultado: 3.8

// c) Resultado de la expresión específica: (nota1 + nota2) * (nota3 + nota4) / 2
// (4.5 + 3.8) * (2.9 + 4.0) / 2
// 8.3 * 6.9 / 2
// 57.27 / 2 = 28.635
resultadoExpresion = (NOTA_1 + NOTA_2) * (NOTA_3 + NOTA_4) / 2;


// PASO 4: MOSTRAR RESULTADOS
console.log("--- Estadísticas de Calificaciones ---");
console.log(`Suma total de notas: ${sumaNotas}`);
console.log(`Promedio de calificaciones: ${promedioNotas}`); // Muestra el valor completo (3.8)
console.log(`Resultado de la expresión: ${resultadoExpresion}`); // Muestra el valor completo (28.635)