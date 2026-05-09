const prompt = require("prompt-sync")();
let numero;
do{
    numero = parseInt(prompt("escribe un numero positivo"));
    if(numero < 0) {
        console.log("Ese numero es negativo")
    }
}while(numero <0);
console.log("¡Perfecto! El numero" + numero + "Sí es positivo");