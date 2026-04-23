function calcularArea(base, altura) {
  return base * altura;  
}
const area1 = calcularArea(5, 3);
console.log("Area 1:", area1);
const area2 = calcularArea(10, 4);
console.log("Area 2:", area2);
const area3 = calcularArea(7, 2.5);
console.log("Area 3:", area3);


function aCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}
const c1 = aCelsius(32);    
console.log(c1); 
const c2 = aCelsius(212);   
console.log(c2); 
const c3 = aCelsius(98.6); 
 console.log(c3); 



 function saludo(hora) {
  if (hora >= 6 && hora <= 11) {
    return "Buenos días";
  } else if (hora >= 12 && hora <= 19) {
    return "Buenas tardes";
  } else {
    return "Buenas noches";
  }
  }
console.log(saludo(8)); 
console.log(saludo(14)); 
console.log(saludo(22)); 