const prompt = require("prompt-sync")();
let nota = prompt("Escribe tu calificación A, B, C, D o F").toUpperCase();
switch(nota) {
    case "A": console.log("Exelente"); break;
    case "B": console.log("Bueno"); break;  
    case "C": console.log("Regular"); break;
    case "D": console.log("Deficiente"); break;
    case "F": console.log("Reprobado"); break;
    default: console.log("Calificación invalida. solo A, B, C, D, F"); break;
s}