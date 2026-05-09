const prompt = require("prompt-sync")();
let letra = prompt("Escribe una letra: ").toLowerCase();
switch(letra) {
case "a":
case "e":
case "i":
case "o":
case "u":
    console.log("Es Vocal");
    break;
    default:
        console.log("Es Consonante");
         break;
    }