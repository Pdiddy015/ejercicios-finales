let contador = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    contador = contador + 1;
  }
}
console.log("Total:", contador);