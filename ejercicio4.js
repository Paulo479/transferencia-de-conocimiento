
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