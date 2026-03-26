import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/app/components/Sidebar';
import { ContentSection } from '@/app/components/ContentSection';
import { Menu, ExternalLink, Phone, Mail, FileText, Shield } from 'lucide-react';

const sections = [
  {
    id: 'intro',
    title: '¿Qué es JavaScript?',
    description: 'JavaScript es un lenguaje de programación interpretado, dialecto del estándar ECMAScript. Se define como orientado a objetos, basado en prototipos, imperativo, débilmente tipado y dinámico. Se utiliza principalmente en el lado del cliente, implementado como parte de un navegador web permitiendo mejoras en la interfaz de usuario y páginas web dinámicas.',
    code: `// Ejemplo básico de JavaScript
console.log("¡Hola, Mundo!");

// JavaScript puede modificar el contenido HTML
document.body.innerHTML = "<h1>Bienvenido a JS</h1>";`
  },
  {
    id: 'types',
    title: 'Tipos de Datos',
    description: 'En JavaScript, existen 7 tipos de datos primitivos: string, number, bigint, boolean, undefined, symbol y null. Además, existe el tipo Object para estructuras más complejas.',
    code: `// String
let nombre = "Juan";

// Number
let edad = 25;
let precio = 19.99;

// Boolean
let esEstudiante = true;

// Undefined (variable declarada sin valor)
let indefinido;

// Null (valor intencionalmente vacío)
let vacio = null;

// Object
let persona = { nombre: "Ana", edad: 30 };

console.log(typeof nombre); // "string"
console.log(typeof edad);   // "number"`
  },
  {
    id: 'variables',
    title: 'Variables',
    description: 'Las variables son contenedores para almacenar datos. En JavaScript moderno (ES6+), se utilizan `let` y `const` principalmente, aunque `var` sigue existiendo por compatibilidad. `const` se usa para valores que no cambiarán, mientras que `let` permite reasignación.',
    code: `// Declaración con let (alcance de bloque, reasignable)
let contador = 0;
contador = 1;

// Declaración con const (alcance de bloque, no reasignable)
const PI = 3.14159;
// PI = 3.14; // Esto daría error

// Declaración antigua con var (alcance de función)
var mensaje = "Hola";`
  },
  {
    id: 'operators',
    title: 'Operadores',
    description: 'JavaScript incluye operadores aritméticos (+, -, *, /), de asignación (=, +=), de comparación (==, ===, !=, !==), lógicos (&&, ||, !) y más. Es importante notar la diferencia entre igualdad débil (==) e igualdad estricta (===).',
    code: `let a = 10;
let b = 5;

// Aritméticos
let suma = a + b; // 15
let modulo = a % b; // 0

// Comparación
console.log(a > b); // true
console.log(5 == "5"); // true (conversión implícita)
console.log(5 === "5"); // false (tipos diferentes)

// Lógicos
let x = true;
let y = false;
console.log(x && y); // false
console.log(x || y); // true`
  },
  {
    id: 'semantics',
    title: 'Semánticas',
    description: 'La semántica se refiere al significado del código. JavaScript es sensible a mayúsculas (case-sensitive) y utiliza el conjunto de caracteres Unicode. Las instrucciones suelen terminar en punto y coma (;), aunque en muchos casos es opcional debido a la inserción automática de punto y coma (ASI).',
    code: `// Case-sensitive: estas son variables diferentes
let miVariable = 1;
let mivariable = 2;

// Bloques de código delimitados por llaves {}
if (true) {
    // Este código pertenece al bloque if
    console.log("Dentro del bloque");
}

// Comentarios de una línea
/* Comentarios
   multilínea */`
  },
  {
    id: 'conversion',
    title: 'Conversión de Tipos',
    description: 'JavaScript es un lenguaje débilmente tipado, lo que significa que a menudo convierte tipos de datos automáticamente (conversión implícita). También podemos convertir tipos manualmente (conversión explícita).',
    code: `// Conversión Implícita (Coerción)
let resultado = "5" + 2; // "52" (concatena)
let resta = "5" - 2; // 3 (convierte a número)

// Conversión Explícita
let numeroStr = "123";
let numeroReal = Number(numeroStr); // 123
let texto = String(123); // "123"
let booleano = Boolean(1); // true

console.log(typeof resultado); // "string"
console.log(typeof resta); // "number"`
  },
  {
    id: 'io',
    title: 'Entrada y Salida',
    description: 'Para interactuar con el usuario o depurar, JavaScript ofrece mecanismos básicos de entrada y salida, principalmente a través del objeto `console` y funciones del navegador como `alert` o `prompt`.',
    code: `// Salida en consola (para depuración)
console.log("Mensaje informativo");
console.error("Mensaje de error");

// Salida visual (bloqueante)
// alert("¡Hola usuario!");

// Entrada de datos (bloqueante)
// let nombre = prompt("¿Cuál es tu nombre?");
// console.log("Hola, " + nombre);

// Salida en el DOM
// document.getElementById("demo").innerText = "Texto dinámico";`
  },
  {
    id: 'structures',
    title: 'Estructuras de Control',
    description: 'Las estructuras de control permiten dirigir el flujo de ejecución del programa. Incluyen condicionales (if...else, switch) y bucles (for, while, do...while).',
    code: `// Condicional If-Else
let hora = 14;
if (hora < 12) {
    console.log("Buenos días");
} else {
    console.log("Buenas tardes");
}

// Bucle For
for (let i = 0; i < 5; i++) {
    console.log("Iteración número " + i);
}

// Bucle While
let contador = 0;
while (contador < 3) {
    console.log("Contador: " + contador);
    contador++;
}`
  },
  {
    id: 'functions',
    title: 'Funciones',
    description: 'Las funciones son bloques de código reutilizables. Se pueden declarar de varias formas: declaración de función, expresión de función y funciones flecha (Arrow Functions) introducidas en ES6.',
    code: `// Declaración de función clásica
function saludar(nombre) {
    return "Hola " + nombre;
}

// Expresión de función
const sumar = function(a, b) {
    return a + b;
};

// Función Flecha (Arrow Function)
const multiplicar = (a, b) => a * b;

// Función Flecha simplificada (retorno implícito)
const cuadrado = x => x * x;

console.log(saludar("Carlos")); // "Hola Carlos"
console.log(cuadrado(4)); // 16`
  },
  {
    id: 'objects',
    title: 'Objetos',
    description: 'Los objetos son colecciones de propiedades, donde una propiedad es una asociación entre un nombre (o clave) y un valor. El valor puede ser una función, en cuyo caso la propiedad es conocida como un método.',
    code: `const coche = {
    marca: "Toyota",
    modelo: "Corolla",
    anio: 2022,
    encendido: false,
    
    // Método
    encender: function() {
        this.encendido = true;
        console.log("El coche está encendido");
    },
    
    // Sintaxis abreviada de método
    detalles() {
        return \`\${this.marca} \${this.modelo} (\${this.anio})\`;
    }
};

console.log(coche.marca); // Acceso con punto
console.log(coche["modelo"]); // Acceso con corchetes
coche.encender(); // Llamada a método`
  }
];

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const mainContent = document.getElementById('main-content-area');
      if (!mainContent) return;

      const scrollPosition = mainContent.scrollTop + 100;
      
      // Since we are scrolling within a div now, offsetTop is relative to the parent if positioned,
      // but usually offsetTop is relative to offsetParent. 
      // A safer way for a scrollable div is to use getBoundingClientRect or ensure relative calculation.
      // However, simple offsetTop often works if the container is the offsetParent.
      // Let's stick to the previous logic but apply it to the mainContent scroll event.
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          // Calculate position relative to the viewport or container
          // For simplicity in a scrollable div:
          const rect = element.getBoundingClientRect();
          // If the top of the element is near the top of the viewport (0-200px)
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section.id);
            break; 
          }
        }
      }
    };

    const mainContent = document.getElementById('main-content-area');
    if (mainContent) {
      mainContent.addEventListener('scroll', handleScroll);
      // Trigger once to set initial state
      handleScroll();
    }
    
    return () => {
      if (mainContent) {
        mainContent.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="animated-bg flex h-screen font-sans text-gray-900 overflow-hidden">
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 z-30 px-6 py-4 md:hidden flex-shrink-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">JS</h1>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -mr-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
          </div>
        </header>

        <main 
          id="main-content-area"
          className="flex-1 overflow-y-auto p-6 md:p-12 scroll-smooth"
        >
          <div className="max-w-4xl mx-auto w-full">
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                Documentación de JavaScript
              </h1>
              <p className="text-xl text-gray-600">
                Una guía completa sobre los fundamentos del lenguaje de programación más popular de la web.
              </p>
            </div>

            <div className="space-y-4">
              {sections.map((section) => (
                <ContentSection
                  key={section.id}
                  id={section.id}
                  title={section.title}
                  description={section.description}
                  code={section.code}
                />
              ))}
            </div>

            <footer className="mt-20 pt-10 border-t border-gray-200 text-sm text-gray-600">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ExternalLink size={16} /> Referencias
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="https://developer.mozilla.org/es/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600 transition-colors">
                        MDN Web Docs
                      </a>
                    </li>
                    <li>
                      <a href="https://es.javascript.info/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600 transition-colors">
                        JavaScript.info
                      </a>
                    </li>
                    <li>
                      <a href="https://www.w3schools.com/js/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-600 transition-colors">
                        W3Schools JS Tutorial
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Phone size={16} /> Contacto
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Phone size={14} className="text-gray-400" />
                      <span>(+52) 564 757 2557</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Mail size={14} className="text-gray-400" />
                      <a href="mailto:Jhovas1112@gmail.com" className="hover:text-yellow-600 transition-colors">
                        Jhovas1112@gmail.com
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield size={16} /> Legal
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                        <FileText size={14} className="text-gray-400" />
                        Términos y Condiciones
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                        <Shield size={14} className="text-gray-400" />
                        Política de Privacidad
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center pt-8 border-t border-gray-100 text-gray-500">
                <p>© {new Date().getFullYear()} JS Docs. Todos los derechos reservados.</p>
              </div>
            </footer>
          </div>
        </main>
      </div>

      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        activeSection={activeSection}
      />
    </div>
  );
}
