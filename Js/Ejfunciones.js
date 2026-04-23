function calcularPropina(totalCuenta, porcentaje) {
  return totalCuenta * (porcentaje / 100);
}
function totalConPropina(totalCuenta, porcentaje) {
  return totalCuenta + calcularPropina(totalCuenta, porcentaje);
}
console.log(calcularPropina(1000, 10));



function calcularDoble(n) {
  return n * 2;
}
console.log(calcularDoble(5));


function esMayorDeEdad(edad) {
  return edad >= 18;
}
console.log(esMayorDeEdad(20));


