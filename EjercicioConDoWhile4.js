const prompt = require("prompt-sync")();
let opcion;
do{
    console.log("\n=== MENU BENEFICIO")
    console.log("1. Tostar cafe");
    console.log("2. Moler Cafe");
    console.log("3. Empacar Cafe");
    console.log("4. Salir");
    opcion = parseInt(prompt("elegir una opcion"));
    if(opcion ==1) {
   console.log("tostando cafe");
    } else if(opcion == 2) {
        console.log("moliendo cafe");
    } else if(opcion == 3) {
        console.log("empacando cafe");
    } else if(opcion == 4) {
        console.log("Saliendo del beneficio");
    } else{
        console.log("opcion invalida.")
    }
} while (opcion != 4);
console.log("Terminado");
