const calcularDoble = n => n * 2;
console.log(calcularDoble(5));


const esMayorDeEdad = edad =>
  edad >= 18;
console.log(esMayorDeEdad(20));


function tirarDado() {
    return Math.round(Math.random() * 6) + 1;
}
for (let i = 1; i <= 10; i++) {
    let resultado = tirarDado();
    console.log(`Tirada ${i}: ${resultado}`);
    
    if (resultado < 1 || resultado > 6) {
        console.log(" Resultado inválido!");
    }
}