# Reto Difícil · Cajero sin ciclos

> "El cajero no piensa en billetes, piensa en divisiones y residuos."

## Enunciado resumido

Un cajero automático de prueba debe entregar un monto en pesos usando la **menor cantidad de piezas posible**. Las denominaciones disponibles son billetes de 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000 pesos, y una moneda de 1.000.

El problema se resuelve con una **estrategia voraz** (elegir siempre la denominación más grande posible), usando solo división entera, residuo y asignación compuesta.

## Entradas, salidas y restricciones

**Entrada:**

| Constante | Tipo | Condición |
|-----------|------|-----------|
| `monto` | entero | ≥ 0 y múltiplo de 1.000 |

**Salida**: siete líneas con la cantidad entregada por cada denominación (incluidas las que valen 0) y una línea final con el total de piezas.

```text
Billetes de 100k: 1,
Billetes de 50k: 1,
Billetes de 20k: 1,
Billetes de 10k: 1,
Billetes de 5k: 1,
Billetes de 2k: 1,
Monedas de 1k: 0,
Total de piezas: 6
```

**Restricciones:**

- Sin ciclos ni arreglos: una línea de cálculo por denominación.
- Sin condicionales: se imprimen también las denominaciones con 0 unidades.
- El restante se actualiza con `%=`.
- El total de piezas se acumula con `+=`.
- Una constante por denominación, con separador numérico (`100_000`).

## Solución (`index.js`)

```javascript
// Denominaciones (de mayor a menor)
const BILLETE_100K = 100_000;
const BILLETE_50K = 50_000;
const BILLETE_20K = 20_000;
const BILLETE_10K = 10_000;
const BILLETE_5K = 5_000;
const BILLETE_2K = 2_000;
const MONEDA_1K = 1_000;

// Dato de entrada
const monto = 187000;
let totalPiezas = 0;
let restante = monto;

// Cálculo por denominación: cuántas caben y cuánto sobra
const b100k = Math.floor(restante / BILLETE_100K);
restante %= BILLETE_100K;
const b50k = Math.floor(restante / BILLETE_50K);
restante %= BILLETE_50K;
const b20k = Math.floor(restante / BILLETE_20K);
restante %= BILLETE_20K;
const b10k = Math.floor(restante / BILLETE_10K);
restante %= BILLETE_10K;
const b5k = Math.floor(restante / BILLETE_5K);
restante %= BILLETE_5K;
const b2k = Math.floor(restante / BILLETE_2K);
restante %= BILLETE_2K;
const m1 = Math.floor(restante / MONEDA_1K);
restante %= MONEDA_1K;

// Total de piezas
totalPiezas += b100k;
totalPiezas += b50k;
totalPiezas += b20k;
totalPiezas += b10k;
totalPiezas += b5k;
totalPiezas += b2k;
totalPiezas += m1;

// Salida
console.log(`Billetes de 100k: ${b100k},
Billetes de 50k: ${b50k},
Billetes de 20k: ${b20k},
Billetes de 10k: ${b10k},
Billetes de 5k: ${b5k},
Billetes de 2k: ${b2k},
Monedas de 1k: ${m1},
Total de piezas: ${totalPiezas}`);
```

## Explicación paso a paso

1. **Constantes**: cada denominación se guarda en una constante con nombre descriptivo y separador numérico (`100_000`), para que el código sea fácil de leer.
2. **Variables de trabajo**: `restante` empieza valiendo `monto` y se declara con `let` porque va cambiando. `totalPiezas` empieza en 0 y también se declara con `let`.
3. **Para cada denominación, de mayor a menor**, se hacen dos operaciones:
   - `Math.floor(restante / DENOMINACION)`: división entera. Responde "¿cuántas piezas de esta denominación caben en lo que falta?".
   - `restante %= DENOMINACION`: residuo. Responde "¿cuánto sigue faltando después de entregar esas piezas?". Es lo mismo que `restante = restante % DENOMINACION`.
4. **Total**: con `+=` se suma la cantidad de cada denominación a `totalPiezas`.
5. **Salida**: un template literal imprime las siete cantidades y el total, incluso las que valen 0 (así no hacen falta condicionales).

## Estrategia voraz

Una estrategia voraz resuelve un problema tomando en cada paso la mejor decisión inmediata, sin volver atrás. Aquí la decisión es: **entregar tantas piezas como se pueda de la denominación más grande que aún quepa**, y con lo que sobra repetir el proceso con la siguiente.

**¿Por qué funciona con estas denominaciones?**

No siempre funciona: con otras denominaciones el voraz puede dar una respuesta que no es la mínima. Por ejemplo, con monedas de 1, 3 y 4 para formar 6, el voraz elige 4+1+1 (3 piezas), pero lo óptimo es 3+3 (2 piezas).

Con las denominaciones del cajero (100.000, 50.000, 20.000, 10.000, 5.000, 2.000, 1.000) sí funciona, y se comprobó así:

- Se calculó, por programación dinámica, la cantidad mínima real de piezas para cada monto múltiplo de 1.000 desde 0 hasta 2.000.000.
- Se comparó con lo que entrega el método voraz.
- Resultado: **0 diferencias**. En todos los montos probados el voraz da el mínimo.

Intuitivamente, ninguna denominación se puede reemplazar por una combinación con menos piezas de las más pequeñas (por ejemplo, un billete de 100.000 vale lo mismo que dos de 50.000, pero son más piezas), así que tomar siempre la más grande posible nunca empeora el resultado.

## Traza del ejemplo 187000

| Paso | Denominación | Cálculo de cantidad | Cantidad | `restante` antes | Cálculo del residuo | `restante` después | `totalPiezas` |
| ------ | -------------- | --------------------- | ---------- | ------------------ | --------------------- | -------------------- | --------------- |
| 0 | (inicio) | - | - | 187000 | - | 187000 | 0 |
| 1 | 100.000 | `floor(187000 / 100000)` | 1 | 187000 | `187000 % 100000` | 87000 | 1 |
| 2 | 50.000 | `floor(87000 / 50000)` | 1 | 87000 | `87000 % 50000` | 37000 | 2 |
| 3 | 20.000 | `floor(37000 / 20000)` | 1 | 37000 | `37000 % 20000` | 17000 | 3 |
| 4 | 10.000 | `floor(17000 / 10000)` | 1 | 17000 | `17000 % 10000` | 7000 | 4 |
| 5 | 5.000 | `floor(7000 / 5000)` | 1 | 7000 | `7000 % 5000` | 2000 | 5 |
| 6 | 2.000 | `floor(2000 / 2000)` | 1 | 2000 | `2000 % 2000` | 0 | 6 |
| 7 | 1.000 | `floor(0 / 1000)` | 0 | 0 | `0 % 1000` | 0 | 6 |

Resultado: 6 piezas (1+1+1+1+1+1+0), igual que en el enunciado.

## Tabla de pruebas

Se ejecutó con `node index.js`, cambiando la constante `monto` en cada caso. En la columna de resultados, las cantidades se escriben en el orden 100k, 50k, 20k, 10k, 5k, 2k, 1k.

| # | Entrada (`monto`) | Resultado esperado | Resultado obtenido | ¿Cumple? |
| --- | ------------------- | -------------------- | -------------------- | ---------- |
| 1 | 187000 | 1, 1, 1, 1, 1, 1, 0 · Total: 6 | 1, 1, 1, 1, 1, 1, 0 · Total: 6 | ✅ |
| 2 | 9000 | 0, 0, 0, 0, 1, 2, 0 · Total: 3 | 0, 0, 0, 0, 1, 2, 0 · Total: 3 | ✅ |
| 3 | 0 (caso borde) | 0, 0, 0, 0, 0, 0, 0 · Total: 0 | 0, 0, 0, 0, 0, 0, 0 · Total: 0 | ✅ |
| 4 | 1000 (caso borde) | 0, 0, 0, 0, 0, 0, 1 · Total: 1 | 0, 0, 0, 0, 0, 0, 1 · Total: 1 | ✅ |
| 5 | 346000 (propio) | 3, 0, 2, 0, 1, 0, 1 · Total: 7 | 3, 0, 2, 0, 1, 0, 1 · Total: 7 | ✅ |
| 6 | 99000 (propio) | 0, 1, 2, 0, 1, 2, 0 · Total: 6 | 0, 1, 2, 0, 1, 2, 0 · Total: 6 | ✅ |

Comprobación manual de los casos propios:

- **346000**: 3 × 100.000 = 300.000 (sobran 46.000) → 2 × 20.000 = 40.000 (sobran 6.000) → 1 × 5.000 (sobran 1.000) → 1 × 1.000. Total: 3+2+1+1 = 7.
- **99000**: 1 × 50.000 (sobran 49.000) → 2 × 20.000 (sobran 9.000) → 1 × 5.000 (sobran 4.000) → 2 × 2.000 (sobran 0). Total: 1+2+1+2 = 6.

## Complejidad

- **Temporal: O(1)**. El programa hace siempre la misma cantidad de operaciones (siete divisiones, siete residuos y siete sumas), sin importar qué tan grande sea `monto`. No hay ciclos ni recursión, así que el tiempo no crece con la entrada.
- **Espacial: O(1)**. Se usa un número fijo de variables (7 constantes de denominación, `monto`, `restante`, `totalPiezas` y 7 cantidades). No se usan arreglos ni estructuras que crezcan con la entrada.

## Cómo ejecutarlo

```bash
node index.js
```
