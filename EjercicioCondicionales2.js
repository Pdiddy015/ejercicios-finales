const prompt = require("prompt-sync")();
let numero = parseInt(prompt("Escribe un numero: "));
if(numero > 0){
    console.log("El numero " + numero + " es positivo.");
}else if (numero < 0){
    console.log("El numero " + numero + "es negativo.");
}else{
    console.log("el numero es cero.");
}