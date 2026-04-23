console.log (10 === 10)
console.log ("5" === 5)
console.log (8 !== 8)
console.log(15 >= 20)
console.log("hola" !== "chau")
console.log (0 === false)
let edad = 3;
if (edad < 5) {
  console.log("Entrada gratuita");
} else if (edad <= 11) {
  console.log("Entrada infantil");
} else if (edad <= 64) {
  console.log("Entrada general");
} else {
  console.log("Entrada jubilado");
}
let mes = 7;
if (mes === 12 || mes === 1 || mes === 2) {
  console.log("Verano");
} else if (mes === 3 || mes === 4 || mes === 5) {
  console.log("Otoño");
} else if (mes === 6 || mes === 7 || mes === 8) {
  console.log("Invierno");
} else {
  console.log("Primavera");
}
let num1 = 10;
let num2 = 0;
let operacion = "dividir";
if (operacion === "sumar") {
  console.log(num1 + num2);
} else if (operacion === "restar") {
  console.log(num1 - num2);
} else if (operacion === "multiplicar") {
  console.log(num1 * num2);
} else if (operacion === "dividir") {
  if (num2 === 0) {
    console.log("Error: no se puede dividir por cero");
  } else {
    console.log(num1 / num2);
  }
} else {
  console.log("Operación no reconocida");
}
const nombre = "";
if (nombre) {
  console.log("Hay nombre");
} else {
  console.log("No hay nombre");
}
const lista = [];
if (lista) {
  console.log("La lista existe");
} else {
  console.log("No existe");
}
const cantidad = 0;
if (cantidad) {
  console.log("Hay items");
} else {
  console.log("No hay items");
}
const mensaje = "0";
if (mensaje) {
  console.log("Hay mensaje");
} else {
  console.log("No hay mensaje");
}
let nombreUsuario = "Ana";
let email = "ana@email.com";
let edad1 = 25;
if (nombreUsuario && email && edad1 >= 18) {
  console.log("Registro válido");
} else {
  console.log("Datos incompletos o inválidos");
}
let precio = 100;
let tieneTarjetaSocio = true;
if (precio > 200 && tieneTarjetaSocio) {
  console.log(precio * 0.70);
} else if (precio > 500 || tieneTarjetaSocio) {
  console.log(precio * 0.80);
} else {
  console.log(precio);
}
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
let num = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("¡Despegue!");
let suma = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 2 !== 0) {
    suma += i;
  }
}
console.log(suma);
let linea = "";
for (let i = 1; i <= 5; i++) {
  linea += "*";
  console.log(linea);
}
const paises = ["Argentina", "Uruguay", "Brasil", "Chile", "Paraguay"];
console.log(paises[0]); 
console.log(paises[paises.length - 1]);
console.log(paises[3]); 
console.log(paises[10]); 
console.log(paises.length); 
paises[2] = "Bolivia";
console.log(paises);
paises.push("Perú");
console.log(paises)
paises.unshift("Venezuela");
console.log(paises); 
const eliminado = paises.pop();
console.log(eliminado); 
console.log(paises); 
const tareas = [];

tareas.push("Estudiar JavaScript");
tareas.push("Hacer ejercicio");
tareas.push("Leer 30 minutos");
tareas.push("Cocinar");
tareas.push("Llamar a un amigo");
console.log("Cantidad de tareas:", tareas.length);
console.log("Lista de tareas:\n" + tareas.join("\n"));
const eliminada = tareas.pop();
console.log("Tarea eliminada:", eliminada);
console.log("Array final:", tareas);
const animales = ["perro", "gato", "conejo", "tortuga", "loro"];
let contador = 1;
for (const animal of animales) {
  console.log(`${contador}. ${animal}`);
  contador++;
}