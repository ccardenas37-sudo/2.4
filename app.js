class Producto {
    constructor(nombre, cantidad, precio, imagen) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
        this.imagen = imagen;
    }

    get subtotal() {
        return this.cantidad * this.precio;
    }

    set cambiarCantidad(nuevaCantidad) {
        this.cantidad = nuevaCantidad;
    }
}

let productos = (JSON.parse(localStorage.getItem("productos")) || [])
    .map(p => new Producto(p.nombre, p.cantidad, p.precio, p.imagen));

let carrito = [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function agregarProducto() {
    let p = new Producto(
        document.getElementById("nombre").value,
        parseInt(document.getElementById("cantidad").value),
        parseFloat(document.getElementById("precio").value),
        document.getElementById("imagen").value
    );

    productos.push(p);
    guardar();
    mostrar();
}

function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    productos.forEach((p, i) => {
        lista.innerHTML += `
        <li>
            ${p.nombre} - Stock: ${p.cantidad} - $${p.precio}
            <br>
            <img src="${p.imagen}" width="50">
            <br>
            <button onclick="agregarAlCarrito(${i})">Añadir</button>
            <button class="btn-del" onclick="eliminarDelInventario(${i})">Eliminar</button>
        </li>`;
    });
}

function agregarAlCarrito(index) {
    let prodOriginal = productos[index];
    let itemEnCarrito = carrito.find(item => item.nombre === prodOriginal.nombre);
    let cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;

    if (cantidadEnCarrito < prodOriginal.cantidad) {
        if (itemEnCarrito) {
            itemEnCarrito.cantidad++;
        } else {
            carrito.push(new Producto(prodOriginal.nombre, 1, prodOriginal.precio, prodOriginal.imagen));
        }
        actualizarInterfazCarrito();
    } else {
        alert("No hay suficiente stock disponible.");
    }
}

function actualizarInterfazCarrito() {
    let listaC = document.getElementById("listaCarrito");
    let totalSpan = document.getElementById("totalVenta");
    listaC.innerHTML = "";
    let total = 0;

    carrito.forEach((p, i) => {
        listaC.innerHTML += `
        <li>
            ${p.nombre} x ${p.cantidad} - Subtotal: $${p.subtotal}
            <button class="btn-del" onclick="quitarDelCarrito(${i})">Quitar</button>
        </li>`;
        total += p.subtotal;
    });

    totalSpan.innerText = total.toFixed(2);
}

function eliminarDelInventario(index) {
    productos.splice(index, 1);
    guardar();
    mostrar();
}

function quitarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

function vender() {
    if (carrito.length === 0) return alert("El carrito está vacío");

    carrito.forEach(item => {
        let pInventario = productos.find(p => p.nombre === item.nombre);
        if (pInventario) {
            pInventario.cantidad -= item.cantidad;
        }
    });

    alert("Venta procesada con éxito");
    imprimir();
    
    carrito = [];
    guardar();
    mostrar();
    actualizarInterfazCarrito();
}

function imprimir() {
    window.print();
}

mostrar();