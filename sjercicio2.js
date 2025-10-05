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