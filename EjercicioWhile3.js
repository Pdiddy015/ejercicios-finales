const prompt = require("prompt-sync")();
let suma = 0;
while (suma < 100){
    let numero = parseFloat(prompt("escribe un numero: "));
    suma = suma + numero;
    console.log("la suma va en: " + suma);
}
console.log("Ya llegaste a 100 o más. suma final: " + suma);
