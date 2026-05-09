const prompt = require("prompt-sync")();
let passwordCorrecta = "JR2026";
let intento;
do{
intento = prompt("escribe la contraseña: ");
if(intento != passwordCorrecta){
    console.log("contraseña incorrecta. intenta de nuevo.");
}
}while(intento != passwordCorrecta);
console.log("¡Bienvenino Su Eminencia! contraseña correcta.");