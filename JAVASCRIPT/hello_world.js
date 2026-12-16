console.log("Hola Mundo!");

const nombres = "moises meza";
let edad = 35.0;
console.log(`Me llamo ${nombres} y tengo ${edad} años.`);

// Condicional
if (edad >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}

// Operador ternario (muy usado en React)
const mensaje = edad >= 18 ? "Acceso permitido" : "Acceso denegado";

// Bucle for
for (let i = 1; i <= 3; i++) {
  console.log("Vuelta número:", i);
}

//Funciones y funciones flecha (Arrow Functions)
// Sirven para agrupar código reutilizable.

// Función tradicional
function sumar(a, b) {
  return a + b;
}

// Función flecha (sintaxis moderna)
const multiplicar = (a, b) => a * b;

const restar = (a,b,c) => a+b-c;

console.log(sumar(4, 5));       // 9
console.log(multiplicar(3, 2)); // 6
console.log(restar(10, 5, 2)); // 3

// Objetos, Arreglos y Desestructuración

// Manejar listas y datos estructurados es el día a día en JavaScript.
// Objeto
const usuario = {
  nombre: "Carlos",
  ciudad: "Lima",
  rol: "Desarrollador"
};

// Desestructuración (extraer propiedades fácilmente)
const { nombre, ciudad } = usuario;
console.log(nombre, ciudad); // Carlos Lima

// Arreglo (Lista) y método .map()
const numeros = [1, 2, 3, 4];
const dobles = numeros.map((num) => num * 2);
console.log(dobles); // [2, 4, 6, 8]


//E. Asincronía (async / await)
//Se usa cuando una tarea tarda tiempo, como pedir datos a un servidor o API.
//

async function obtenerUsuario() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const datos = await respuesta.json();
    console.log("Usuario obtenido:", datos.name);
  } catch (error) {
    console.error("Ocurrió un error:", error);
  }
}

obtenerUsuario();



