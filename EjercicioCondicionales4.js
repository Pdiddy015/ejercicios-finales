const prompt = require("prompt-sync")();
let num1 = parseInt(prompt("Escribe el primer número: "));
let num2 = parseInt(prompt("Escribe el Segundo número: "));
let num3 = parseInt(prompt("Escribe el Tercer número: "));
if(num1 >= num2 && num1 >= num3){
    console.log("El Mayor Es: " + num1);
}else if(num2 >= num1 && num2 >= num3){
}else{
    console.log("El mayor es:" + num3);
}