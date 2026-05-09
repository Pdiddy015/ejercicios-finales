const prompt = require("prompt-sync")();
let dia = parseInt(prompt("Numero del 1 al 7: "));
switch(dia){
    case 1: console.log("Lunes"); break;
    case 2: console.log("Martes"); break;
    case 3: console.log("Miercoles"); break;
    case 4: console.log("Jueves"); break;
    case 5: console.log("Viernes"); break;
    case 6: console.log("Sabado"); break;
    case 7: console.log("Domingo"); break;
    case 67: console.log("Six Sevenn"); break;
    default: console.log("Numero Invalido, Solo 1-7"); break;}