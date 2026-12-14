# Reto Medio · Odómetro del ciclista

> "Cada kilómetro cuenta, pero solo si sabes medirlo."

## Enunciado resumido

Un club de ciclismo de Medellín registra cada salida con dos datos: los **kilómetros recorridos** y la **duración en minutos**. El programa transforma esos datos crudos en un resumen legible usando variables, operadores y template literals.

## Entradas, salidas y restricciones

**Entradas** (dos constantes al inicio de `index.js`):

| Constante | Tipo | Condición |
|-----------|------|-----------|
| `km` | número decimal | ≥ 0 |
| `minutos` | entero | > 0 |

Hoy no se valida: se asume que los datos son correctos.

**Salida**: un único texto con el formato

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

**Restricciones:**

- Sin condicionales ni ciclos (se ven en el día 2).
- Solo `let` y `const` (nada de `var`).
- Redondeo con `Math.round(valor * 100) / 100`.
- El resumen se construye con un único template literal (sin concatenar con `+`).
- Constantes con nombres descriptivos en camelCase.

## Análisis: fórmulas (estilo PSeInt)

```text
Algoritmo OdometroDelCiclista
    Definir km, minutos Como Real
    Definir MILLAS_POR_KM Como Real
    MILLAS_POR_KM <- 0.621371

    millas          <- redon(km * MILLAS_POR_KM * 100) / 100
    horas           <- trunc(minutos / 60)
    minutosRestantes <- minutos MOD 60
    velocidadKmH    <- redon((km / (minutos / 60)) * 10) / 10

    Escribir "Recorrido: ", km, " km (", millas, " mi) | Duración: ",
             horas, " h ", minutosRestantes, " min | Velocidad: ",
             velocidadKmH, " km/h"
FinAlgoritmo
```

| Cálculo | Fórmula | Equivalente en JavaScript |
| --------- | --------- | --------------------------- |
| Millas | `km × 0.621371`, redondeado a 2 decimales | `Math.round(km * KM_A_MILLAS * 100) / 100` |
| Horas | división entera `minutos ÷ 60` | `Math.floor(minutos / 60)` |
| Minutos sobrantes | residuo `minutos MOD 60` | `minutos % 60` |
| Velocidad (km/h) | `km ÷ (minutos ÷ 60)`, redondeado a 1 decimal | `Math.round((km / (minutos / 60)) * 10) / 10` |

## Solución (`index.js`)

```javascript
// Datos de entrada (se asume que son correctos)
const km = 42.5;
const minutos = 125;

// Constante de conversión
const KM_A_MILLAS = 0.621371;

// Cálculos
const millas = Math.round(km * KM_A_MILLAS * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const velocidadKmH = Math.round((km / (minutos / 60)) * 10) / 10;

// Salida: un único template literal
console.log(
  `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`
);
```

## Explicación paso a paso

1. **Datos de entrada**: `km` y `minutos` se declaran con `const` al inicio, para cambiarlos fácilmente en cada prueba.
2. **Constante de conversión**: `KM_A_MILLAS` guarda el valor `0.621371` con nombre descriptivo, así no hay "números mágicos" en el código.
3. **Millas**: se multiplica `km` por la constante y luego se aplica `Math.round(valor * 100) / 100`. Multiplicar por 100, redondear y dividir por 100 deja exactamente 2 decimales.
4. **Horas y minutos**: `Math.floor(minutos / 60)` da las horas completas (división entera) y `minutos % 60` da los minutos que sobran (residuo).
5. **Velocidad**: se convierten los minutos a horas (`minutos / 60`), se divide `km` entre esas horas y se redondea a 1 decimal con el mismo truco (`* 10` y `/ 10`).
6. **Salida**: un solo template literal con `${...}` inserta todas las variables en el texto.

## Traza del ejemplo 1 (`km = 42.5`, `minutos = 125`)

| Paso | Operación | Resultado |
| ----- | ----------- | ----------- |
| 1 | `42.5 * 0.621371` | `26.4082...` |
| 2 | `Math.round(26.4082... * 100) / 100` = `Math.round(2640.82...) / 100` = `2641 / 100` | `26.41` |
| 3 | `Math.floor(125 / 60)` = `Math.floor(2.0833...)` | `2` |
| 4 | `125 % 60` | `5` |
| 5 | `125 / 60` | `2.0833...` horas |
| 6 | `42.5 / 2.0833...` | `20.4` |
| 7 | `Math.round(20.4 * 10) / 10` = `204 / 10` | `20.4` |
| 8 | Template literal | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` |

## Tabla de pruebas

Se ejecutó con `node index.js`, cambiando las constantes `km` y `minutos` en cada caso.

| # | Entrada | Resultado esperado | Resultado obtenido | ¿Cumple? |
| --- | --------- | -------------------- | -------------------- | ---------- |
| 1 | `km = 42.5`, `minutos = 125` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` | ✅ |
| 2 | `km = 10`, `minutos = 60` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` | ✅ |
| 3 | `km = 0`, `minutos = 45` (caso borde) | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` | ✅ |
| 4 | `km = 25`, `minutos = 90` (propio) | `Recorrido: 25 km (15.53 mi) \| Duración: 1 h 30 min \| Velocidad: 16.7 km/h` | `Recorrido: 25 km (15.53 mi) \| Duración: 1 h 30 min \| Velocidad: 16.7 km/h` | ✅ |
| 5 | `km = 5.5`, `minutos = 17` (propio) | `Recorrido: 5.5 km (3.42 mi) \| Duración: 0 h 17 min \| Velocidad: 19.4 km/h` | `Recorrido: 5.5 km (3.42 mi) \| Duración: 0 h 17 min \| Velocidad: 19.4 km/h` | ✅ |

Los casos propios cubren una duración exacta de hora y media (caso 4) y una salida de menos de una hora con decimales en los kilómetros (caso 5).

## Complejidad

- **Temporal: O(1)**. El programa hace un número fijo de operaciones aritméticas y una impresión, sin importar el valor de `km` o `minutos`. No hay ciclos ni recursión.
- **Espacial: O(1)**. Solo se guardan unas pocas variables numéricas (`km`, `minutos`, `KM_A_MILLAS`, `millas`, `horas`, `minutosRestantes`, `velocidadKmH`), una cantidad constante que no crece con la entrada.

## Cómo ejecutarlo

```bash
node index.js
```
