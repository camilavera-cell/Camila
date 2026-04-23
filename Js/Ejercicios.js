for (let i = 1; i <= 5; i++) {
console.log(i);
}
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
let suma = 0;

for (let i = 1; i <= 100; i++) {
  suma = suma + i;
}

console.log(suma); 

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
const sabores = [
  "vainilla",
  "chocolate",
  "frutilla",
  "limón",
  "dulce de leche"
];
console.log(sabores[0])
console.log(sabores[sabores.length - 1])
console.log(sabores[2])
console.log(sabores[10])
sabores[1] = "menta granizada";
console.log(sabores, "Length:", sabores.length);
sabores.push("tramontana");
console.log(sabores, "Length:", sabores.length);
sabores.unshift("crema americana");
console.log(sabores, "Length:", sabores.length)
const compras = [];
compras.push("peras");
compras.push("bananas");
compras.push("duraznos");
compras.push("ciruelas");
console.log("Cantidad de productos:", compras.length);
const eliminado = compras.pop();
console.log("Producto eliminado:", eliminado); 
console.log(compras.join(" | "))
const colores = ["rojo", "verde", "azul", "amarillo", "violeta"];

for (const color of colores) {
  console.log(color);
}
const numeros = [3, -1, 7, -4, 0, 12, -9, 5];

for (const numero of numeros) {
  if (numero > 0) {
    console.log(numero);
  }
}
const precios = [150, 200, 75, 320, 100];

let total = 0;

for (const precio of precios) {
  total = total + precio;
}

console.log(total);
const palabras = [
  "sol",
  "computadora",
  "mar",
  "programación",
  "luz",
  "televisor",
];

for (const palabra of palabras) {
  if (palabra.length >= 5) {
    console.log(palabra);
  }
}