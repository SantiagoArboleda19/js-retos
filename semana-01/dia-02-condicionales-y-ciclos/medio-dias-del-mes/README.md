# Reto Medio · Calendario: ¿cuántos días tiene el mes?

> "Un año bisiesto no es cada cuatro años, es una regla con excepciones."

## Enunciado resumido

Una app de reservas necesita saber cuántos días tiene un mes para dibujar su calendario. La regla de los años bisiestos tiene excepciones: un año es bisiesto si es divisible entre 4, **excepto** los divisibles entre 100, **salvo** que también sean divisibles entre 400.

El reto aplica condicionales combinados y `switch` para resolver esa regla de negocio.

## Entradas, salidas y restricciones

**Entradas**: dos valores leídos como texto (constantes de prueba) y convertidos con `Number()`:

| Valor | Descripción | Condición válida |
|-------|-------------|------------------|
| `month` | número del mes | entero entre 1 y 12 |
| `year` | año | entero positivo |

**Salidas**

- El número de días del mes (por ejemplo, `29`), o
- El mensaje `Entrada inválida: <motivo>.`

**Restricciones**

- Usar `===` (nunca `==`).
- No usar arreglos ni objetos (se ven en la semana 2).
- El `switch` agrupa casos (sin `break`) y tiene `default`.
- Febrero se resuelve con un ternario (28 o 29).

## Solución (`index.js`)

```javascript
const monthText = "2";
const yearText = "2024";

const month = Number(monthText);
const year = Number(yearText);

function daysOfMonth(month) {
    if (Number.isNaN(month)) {
        return "Entrada inválida: el mes debe ser un número.";
    }

    if (month < 1 || month > 12) {
        return "Entrada inválida: el mes debe estar entre 1 y 12.";
    }

    if (!Number.isInteger(month)) {
        return "Entrada inválida: el mes debe ser un número entero.";
    }

    if (Number.isNaN(year) || !Number.isInteger(year) || year <= 0) {
        return "Entrada inválida: el año debe ser un entero positivo.";
    }

    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

    switch (month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            return 31;
        case 4: case 6: case 9: case 11:
            return 30;
        case 2:
            return isLeapYear ? 29 : 28;
        default:
            return null
    }
}

console.log(daysOfMonth(month));
```

## Explicación paso a paso

1. **Entradas como texto**: `monthText` y `yearText` simulan datos leídos como texto (como los que entregaría un `prompt`). Se dejan como constantes de prueba para poder ejecutar con `node index.js`.
2. **Conversión**: `Number()` convierte cada texto a número. Si el texto no es un número (por ejemplo `"abc"`), el resultado es `NaN`.
3. **Validación del mes** (dentro de `daysOfMonth`), en este orden:
   - `Number.isNaN(month)`: el mes debe ser un número.
   - `month < 1 || month > 12`: el mes debe estar en el rango 1 a 12. Se usa `||` porque basta con que se cumpla una de las dos condiciones para que sea inválido.
   - `!Number.isInteger(month)`: el mes debe ser entero (descarta valores como 1.5).
4. **Validación del año**: debe ser un número (`Number.isNaN`), entero (`Number.isInteger`) y mayor que 0.
5. **Año bisiesto**: `isLeapYear` se calcula con una sola expresión lógica (ver la tabla de verdad más abajo).
6. **`switch` con agrupación de casos**: los meses 1, 3, 5, 7, 8, 10 y 12 comparten un bloque (31 días), igual que 4, 6, 9 y 11 (30 días). No hace falta `break` porque cada bloque termina en `return`.
7. **Febrero**: `isLeapYear ? 29 : 28`, un ternario que elige entre 29 y 28.
8. **`default`**: devuelve `null`. Con la validación previa nunca se ejecuta, pero deja el `switch` completo.
9. **Salida**: la función **retorna** el resultado (número o mensaje) y se imprime con un único `console.log` al final.

## La regla bisiesta: tabla de verdad

La regla es `(year % 4 === 0 && year % 100 !== 0) || year % 400 === 0`.

| Año | ¿Divisible entre 4? | ¿Divisible entre 100? | ¿Divisible entre 400? | `(div4 && !div100)` | `div400` | ¿Bisiesto? |
|-----|---------------------|-----------------------|-----------------------|---------------------|----------|------------|
| 2023 | No | No | No | No | No | **No** |
| 2024 | Sí | No | No | Sí | No | **Sí** |
| 1900 | Sí | Sí | No | No | No | **No** |
| 2000 | Sí | Sí | Sí | No | Sí | **Sí** |

Cómo leerla:

- **2023**: no es divisible entre 4, así que no es bisiesto.
- **2024**: divisible entre 4 y no entre 100, así que es bisiesto.
- **1900**: divisible entre 4, pero también entre 100 (la excepción) y no entre 400, así que **no** es bisiesto.
- **2000**: divisible entre 100 (la excepción), pero también entre 400 (la excepción de la excepción), así que sí es bisiesto.

## Traza del ejemplo `month = 2`, `year = 1900`

| Paso | Operación | Resultado |
|------|-----------|-----------|
| 1 | `Number("2")` y `Number("1900")` | `month = 2`, `year = 1900` |
| 2 | `Number.isNaN(2)` | `false`, sigue |
| 3 | `2 < 1 \|\| 2 > 12` | `false`, sigue |
| 4 | `!Number.isInteger(2)` | `false`, sigue |
| 5 | `Number.isNaN(1900) \|\| !Number.isInteger(1900) \|\| 1900 <= 0` | `false`, sigue |
| 6 | `1900 % 4 === 0` | `true` |
| 7 | `1900 % 100 !== 0` | `false`, así que `(true && false)` = `false` |
| 8 | `1900 % 400 === 0` | `false` (1900 / 400 = 4.75) |
| 9 | `false \|\| false` | `isLeapYear = false` |
| 10 | `switch (2)` entra en `case 2` | `isLeapYear ? 29 : 28` |
| 11 | Salida | `28` |

## Tabla de pruebas

Se ejecutó con `node index.js`, cambiando `monthText` y `yearText` en cada caso.

| # | Entrada (mes, año) | Resultado esperado | Resultado obtenido | ¿Cumple? |
|---|--------------------|--------------------|--------------------|----------|
| 1 | `"2"`, `"2024"` | `29` | `29` | ✅ |
| 2 | `"2"`, `"1900"` | `28` | `28` | ✅ |
| 3 | `"2"`, `"2000"` | `29` | `29` | ✅ |
| 4 | `"11"`, `"2026"` | `30` | `30` | ✅ |
| 5 | `"13"`, `"2026"` (caso borde) | `Entrada inválida: el mes debe estar entre 1 y 12.` | `Entrada inválida: el mes debe estar entre 1 y 12.` | ✅ |
| 6 | `"abc"`, `"2026"` (caso borde) | `Entrada inválida: el mes debe ser un número.` | `Entrada inválida: el mes debe ser un número.` | ✅ |
| 7 | `"2"`, `"2023"` (propio) | `28` | `28` | ✅ |
| 8 | `"5"`, `"-10"` (propio) | `Entrada inválida: el año debe ser un entero positivo.` | `Entrada inválida: el año debe ser un entero positivo.` | ✅ |

Los casos propios cubren un febrero de año no bisiesto normal (caso 7) y la validación del año (caso 8).

## Complejidad

- **Temporal: O(1)**. El programa hace siempre un número fijo de comparaciones y operaciones de residuo, sin importar los valores de `month` y `year`. No hay ciclos ni recursión.
- **Espacial: O(1)**. Solo guarda unas pocas variables numéricas y booleanas (`month`, `year`, `isLeapYear`). No usa arreglos ni estructuras que crezcan.

## Cómo ejecutarlo

```bash
node index.js
```
