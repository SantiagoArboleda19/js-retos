const BILLETE_100K = 100_000;
const BILLETE_50K = 50_000;
const BILLETE_20K = 20_000;
const BILLETE_10K = 10_000;
const BILLETE_5K = 5_000;
const BILLETE_2K = 2_000;
const MONEDA_1K = 1_000;

const monto = 187000;
let totalPiezas = 0;
let restante = monto;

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

totalPiezas += b100k;
totalPiezas += b50k;
totalPiezas += b20k;
totalPiezas += b10k;
totalPiezas += b5k;
totalPiezas += b2k;
totalPiezas += m1;

console.log(`Billetes de 100k: ${b100k},
Billetes de 50k: ${b50k},
Billetes de 20k: ${b20k},
Billetes de 10k: ${b10k},
Billetes de 5k: ${b5k},
Billetes de 2k: ${b2k},
Monedas de 1k: ${m1},
Total de piezas: ${totalPiezas}`);
