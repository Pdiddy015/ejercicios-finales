const prompt = require("prompt-sync")();
let salario = parseFloat(prompt("Escribe tu salario: "));
if (salario < 3000){
    let aumento = salario * 0.10;
    let salarioNuevo = salario + aumento;
    console.log("Te toca aumento");
    console.log("aumento: Q" + aumento);
    console.log("salario nuevo: Q" + salario)
}else{
    console.log("No te toca aumento . Tu salario: Q" + salario);
}