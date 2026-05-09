const prompt = require("prompt-sync")();
let numero = 1;
while (numero !== 0){
    numero = Number(prompt("escribe un numero. Pon 0 para salir: "));
    console.log("Escribiste: ", numero);
}
console.log("Ya saliste porque pusiste 0");