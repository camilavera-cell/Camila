let precio = 100;
let tieneTarjetaSocio = true;
if (precio > 200 && tieneTarjetaSocio) {
  console.log(precio * 0.70);
} else if (precio > 500 || tieneTarjetaSocio) {
  console.log(precio * 0.80);
} else {
  console.log(precio);
}