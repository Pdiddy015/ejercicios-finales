const prompt = require("prompt-sync")();
let nota = parseInt(prompt("Escribe tu nota de 0 a 100: "));
if(nota >= 75){
    console.log("¡Aprobaste; Felicidades!");
}else{
    console.log("¡Reprobaste, sigue mejorando!");
}