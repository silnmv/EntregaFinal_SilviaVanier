const ClaveCarrito = "carrito";

document.addEventListener("DOMContentLoaded", function() {
    cargarProductosEnCarrito();
});


document.addEventListener("DOMContentLoaded", function () {
    cargarProductosEnCarrito();

    document.getElementById("tabla-carrito").addEventListener("click", function (event) {
        const boton = event.target.closest(".eliminar");
        if (!boton) return;
        eliminarDelCarrito(Number(boton.dataset.id));
    });

    document.getElementById("confirmar").addEventListener("click", confirmarCompra);
});

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem(ClaveCarrito)) || [];
}

function cargarProductosEnCarrito() {
    const carrito = obtenerCarrito();
    const tabla = document.getElementById("tabla-carrito");

    let subtotal = 0;
    tabla.innerHTML = "";

    if (carrito.length === 0) {
        tabla.innerHTML = '<tr><td colspan="6">El carrito está vacío.</td></tr>';
    } else {
        carrito.forEach(producto => {
            tabla.innerHTML += crearFilaProducto(producto);
            subtotal += producto.price * producto.cantidad;
        });
    }

    actualizarTotal(subtotal);
}

function crearFilaProducto(producto) {
  
    return `<tr>
        <td><button class="eliminar" data-id="${producto.id}">Eliminar</button></td>
        <td><img src="${producto.image}" alt="${producto.title}" width="50"></td>
        <td>${producto.title}</td>
        <td>$${producto.price.toLocaleString("es-AR")}</td>
        <td>${producto.cantidad}</td>
        <td>$${(producto.price * producto.cantidad).toLocaleString("es-AR")}</td>
    </tr>`;
}

function eliminarDelCarrito(id) {
    const carrito = obtenerCarrito().filter(item => item.id !== id);
    localStorage.setItem(ClaveCarrito, JSON.stringify(carrito));
    cargarProductosEnCarrito(); 
}

function actualizarTotal(subtotal) {
    const totalElement = document.getElementById("total-amount");
    totalElement.textContent = subtotal.toLocaleString("es-AR", { minimumFractionDigits: 2 });
}

function confirmarCompra() {
    if (obtenerCarrito().length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    alert("Gracias por tu compra!");
    localStorage.removeItem(ClaveCarrito);
    cargarProductosEnCarrito();
}