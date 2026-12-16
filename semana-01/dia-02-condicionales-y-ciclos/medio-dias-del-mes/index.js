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


