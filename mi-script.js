const productos = [
    {id: 1, nombre: "Taza cerámica", precio: 9000, descripcion: "Cuenta con una capacidad de 330 ml y es apta para microondas.", imagen: "./productos/tazas.jpg"},
    {id: 2, nombre: "Rompecabezas", precio: 12000, descripcion: "Rompecabezas de madera con 30 piezas.", imagen: "./productos/rompecabezas.jpg"},
    {id: 3, nombre: "Botinero", precio: 15000, descripcion: "Botinero confeccionado en simil neopreno y cordura.", imagen: "./productos/botinero.jpg"},
    {id: 4, nombre: "Bolsa de auto", precio: 10000, descripcion: "Bolsa de auto confeccionada en simil neopreno.", imagen: "./productos/bolsaauto.jpg"},
    {id: 5, nombre: "Bolso matero", precio: 23000, descripcion: "Bolso matero simil cuero.", imagen: "./productos/bolso.jpg"},
    {id: 6, nombre: "Gorra", precio: 8500, descripcion: "Gorra con cierre regulable.", imagen: "./productos/gorra.jpg"},
    {id: 7, nombre: "Cartuchera canopla", precio: 12000, descripcion: "Cartuchera canopla resistente, con dos compartimientos.", imagen: "./productos/canopla.jpg"},
    {id: 8, nombre: "Mochila", precio: 22500, descripcion: "Mochila ideal para estudiantes, confeccionada en simil neopreno y cordura.", imagen: "./productos/mochila.jpg"},
    {id: 9, nombre: "Destapador", precio: 2000, descripcion: "Destapador de calidad para botellas confeccionado en metal y madera.", imagen: "./productos/destapador.jpg"},
    {id: 10, nombre: "Cuaderno", precio: 9000, descripcion: "Cuaderno universitario.", imagen: "./productos/cuaderno.jpg"},
    {id: 11, nombre: "Monedero", precio: 1500, descripcion: "Monedero pequeño para llevar dinero.", imagen: "./productos/monedero.jpg"},
    {id: 12, nombre: "Taza escolar", precio: 9000, descripcion: "Taza escolar apta microondas.", imagen: "./productos/taza.jpg"},
    {id: 13, nombre: "Cartuchera", precio: 5000, descripcion: "Cartuchera con cierre, simil neopreno.", imagen: "./productos/cartuchera.jpg"},
];


function buscarporid(id, productos) { 
    for (const producto of productos) {
        if (producto.id === id) {
            return producto;
        }
    }
    return null;
}

//console.log(buscarporid(5, productos)); 

function buscarpornombre(nombre, productos) {
    for (const producto of productos) {
        if (producto.nombre.toLowerCase() === nombre.toLowerCase()) {
            return producto;
        }
    }
    return null;
}

//console.log(buscarpornombre("Bolsa de auto", productos)); 

function crearCard(producto) {      // Agregar productos desde JS (manejo del DOM)
    const card = document.createElement("article");
    card.className = "producto-card";

    const nombre = document.createElement("h4");
    nombre.textContent = producto.nombre;
    
    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.className = "precio";
    precio.textContent = "Precio: $" + producto.precio;

    const botonCarrito = document.createElement("button");
    botonCarrito.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';

    botonCarrito.addEventListener("click", () => {
        agregarAlCarrito(producto);
        console.log("Producto agregado al carrito:", producto);
    });
    
    card.appendChild(nombre);
    card.appendChild(imagen);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(botonCarrito);
    return card;

}

const contenedor = document.getElementById("productos");
productos.forEach(producto => {
    contenedor.appendChild(crearCard(producto));
});

/* En caso de usar api para traer los productos y crear las cards)
// fakestoreapi (apirest)

let productosAPI = [];

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        productosAPI = data;
        console.log("Datos de la API:", data);
    })
    .catch(error => console.error("Error al obtenerlos:", error));

function creardeCardAPI(productosAPI) {
     const card = document.createElement("article");
    card.className = "producto-card";
}
function dibujarProductosAPI() {
    const contenedor = document.getElementById("productos");
    contenedor.innerHTML = productosAPI.map(p => creardeCardAPI(p)).join("");
}
    function adjuntarEventos() {
        const boton = document.getElementById('botonCarrito');
        boton.addEventListener('click', () => {
            console.log('Producto agregado al carrito');
        });
    }

*/

// validación del formulario de contacto desde JS
const formulario = document.getElementById("contacto form");
const nombreInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mensajeInput = document.getElementById("message");


formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (nombreInput.value.trim() === "") {
        alert("Por favor, ingrese su nombre.");
        nombreInput.focus();
        return;
    }

    if (emailInput.value.trim() === "") {
        alert("Por favor, ingrese su email.");
        emailInput.focus();
        return;
    }

    if (mensajeInput.value.trim() === "") {
        alert("Por favor, ingrese su mensaje.");
        mensajeInput.focus();
        return;
    }

    formulario.submit();

});

// Agregar al carrito 
function agregarAlCarrito(producto) {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existente = carrito.find(item => item.id === producto.id);
    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.nombre,
            price: producto.precio,
            image: producto.imagen,
            description: producto.descripcion,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    console.log("Carrito actual:", carrito);
}