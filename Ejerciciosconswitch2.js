const prompt = require("prompt-sync")();
console.log("==MENÚ==");
console.log("1. sumar");
console.log("2. Resta");
console.log("3. Multiplicar");
console.log("4. Salir");
let opcion = parseInt(prompt("Elige una opcion"));
switch(opcion){
    case 1: console.log("Eligiste Sumar"); break;
    case 2: console.log("Eligiste Restar"); break;
    case 3: console.log("Eligiste Multiplicar"); break;
    case 4: console.log("Saliendo del pregrama"); break;
    default: console.log("Opcion invalida");
}