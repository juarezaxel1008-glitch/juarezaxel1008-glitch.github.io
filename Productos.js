// 1. Definición de los 7 sabores con sus datos
const productos = [
    { 
        nombre: "Maracuyá", 
        desc: "La suavidad y el sabor ahumado del mezcal se combinan con la intensidad tropical y refrescante de la maracuyá.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Maracuya.png" 
    },
    { 
        nombre: "Tamarindo", 
        desc: "Un equilibrio perfecto entre lo ácido del tamarindo y la fuerza del agave oaxaqueño.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Tamarindo.png" 
    },
    { 
        nombre: "Jamaica", 
        desc: "Refrescante y floral, con ese toque carmesí que deleita el paladar en cada trago.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Jamaica.png" 
    },
    { 
        nombre: "Frutos rojos", 
        desc: "Una explosión de frescura con notas de fresa, frambuesa y mora azul maceradas cuidadosamente para lograr una armonía dulce y potente.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Frutos Rojos.png" // Corregido: Espacio y Mayúsculas
    },
    { 
        nombre: "Guayaba", 
        desc: "Dulce y aromático, capturando la esencia frutal de los campos de Oaxaca.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Guayaba.png" 
    },
    { 
        nombre: "Piña", 
        desc: "Sabor tropical vibrante que resalta las notas dulces del agave cocido.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Piña.png" // Corregido: Con la letra ñ
    },
    { 
        nombre: "Guanábana", 
        desc: "Cremoso y exótico, una experiencia única para paladares exigentes.", 
        precio: "$220.00", 
        img: "Inicio Fotos/Guanábana.png" // Corregido: Con acento en la á
    }
];

let indiceActual = 0;

// 2. Referencias a los elementos del HTML
const nombreTxt = document.getElementById('nombreSabor');
const descTxt = document.getElementById('descripcionSabor');
const precioTxt = document.getElementById('precioSabor');
const imgProd = document.getElementById('imgProducto');
const menuFrutales = document.getElementById('menuFrutales');

// 3. Función para actualizar la interfaz
function actualizarPantalla() {
    const p = productos[indiceActual];
    
    // Efecto de transición: bajamos la opacidad
    imgProd.style.opacity = 0;

    setTimeout(() => {
        // Cambiamos los textos
        nombreTxt.textContent = p.nombre;
        descTxt.textContent = p.desc;
        precioTxt.textContent = p.precio;
        
        // Cambiamos la imagen
        imgProd.src = p.img;
        
        // Restauramos la opacidad
        imgProd.style.opacity = 1;
    }, 250); // Tiempo que dura el desvanecimiento

    actualizarListaLateral();
}

// 4. Función para marcar el sabor activo en la lista derecha
function actualizarListaLateral() {
    menuFrutales.innerHTML = ""; // Limpiamos la lista
    
    productos.forEach((p, index) => {
        const li = document.createElement('li');
        li.textContent = p.nombre;
        
        // Si es el sabor que estamos viendo, le ponemos la clase 'active'
        if(index === indiceActual) {
            li.classList.add('active');
        }
        
        // Permitir que se pueda hacer clic directamente en el nombre del sabor
        li.onclick = (e) => {
            e.preventDefault();
            indiceActual = index;
            actualizarPantalla();
        };
        
        menuFrutales.appendChild(li);
    });
}

// 5. Configuración de los botones (Flechas)
document.getElementById('btnNext').onclick = (e) => {
    e.preventDefault(); // Evita recarga de página
    indiceActual = (indiceActual + 1) % productos.length; // Ciclo infinito hacia adelante
    actualizarPantalla();
};

document.getElementById('btnPrev').onclick = (e) => {
    e.preventDefault(); // Evita recarga de página
    indiceActual = (indiceActual - 1 + productos.length) % productos.length; // Ciclo infinito hacia atrás
    actualizarPantalla();
};

// 6. Carga inicial
actualizarPantalla();