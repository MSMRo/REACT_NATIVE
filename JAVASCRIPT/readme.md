# Tutorial JavaScript

JavaScript es un lenguaje **interpretado** (o compilado sobre la marcha), por lo que **no necesitas compilarlo** manualmente como C++ o Java antes de usarlo. Solo escribes el código y lo ejecutas directamente.

---

## 1. Cómo ejecutar ("compilar") código JavaScript

Tienes tres formas principales de correr tus códigos:

1. **Con Node.js en tu computadora (Recomendado):**
* Instala **Node.js (versión LTS)** y **Visual Studio Code**.
* Crea un archivo llamado `hola.js` y escribe `console.log("Hola mundo");`.
* Abre la terminal en VS Code y ejecuta:
```bash
node hola.js

```




2. **En la consola del navegador (Sin instalar nada):**
* Abre Chrome, Edge o Firefox, presiona **F12** y ve a la pestaña **Consola (Console)**.
* Escribe cualquier código JavaScript y presiona **Enter** para ver el resultado al instante.


3. **Editores en línea (Para practicar rápido):**
* Usa páginas gratuitas como **RunJS** (app de escritorio), **PlayCode.io** o **JSFiddle** para escribir código y ver la salida en tiempo real.



(Nota: Si escuchas hablar de "compilar" en el mundo JavaScript, suele referirse a **TypeScript** o a herramientas como Vite/Expo que transforman el código moderno para producción.)

---

## 2. Tutorial rápido: Fundamentos de JavaScript (ES6+)

Aprende estos cinco pilares en orden; son la base exacta que necesitarás tanto para web como para React y React Native.

### A. Variables y tipos de datos

Usa `const` por defecto (valores que no cambian) y `let` cuando necesites reasignar el valor. Evita `var`.

```javascript
const nombre = "Ana";        // Texto (String)
let edad = 25;               // Número (Number)
const esEstudiante = true;   // Booleano (Boolean)

edad = 26; // Permitido porque usa let
console.log(`Hola, soy ${nombre} y tengo ${edad} años.`); // Template strings

```

### B. Condicionales y bucles

Controlan el flujo de tu programa.

```javascript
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

```

### C. Funciones y funciones flecha (*Arrow Functions*)

Sirven para agrupar código reutilizable.

```javascript
// Función tradicional
function sumar(a, b) {
  return a + b;
}

// Función flecha (sintaxis moderna)
const multiplicar = (a, b) => a * b;

console.log(sumar(4, 5));       // 9
console.log(multiplicar(3, 2)); // 6

```

### D. Objetos, Arreglos y Desestructuración

Manejar listas y datos estructurados es el día a día en JavaScript.

```javascript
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

```

### E. Asincronía (`async / await`)

Se usa cuando una tarea tarda tiempo, como pedir datos a un servidor o API.

```javascript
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

```

---

## 3. Dónde seguir aprendiendo gratis

* **javascript.info (en español):** [es.javascript.info](https://es.javascript.info/) — El mejor tutorial interactivo paso a paso, desde cero hasta nivel avanzado.
* **MDN Web Docs:** [developer.mozilla.org/es/docs/Web/JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript) — La documentación de referencia oficial.

