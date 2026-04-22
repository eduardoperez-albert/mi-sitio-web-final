let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {

    carrito.push({ nombre, precio });

    total += precio;

    actualizarInterfaz();
}

function actualizarInterfaz() {
    const lista = document.getElementById('cart-items');
    const displayTotal = document.getElementById('total-price');
    const displayCount = document.getElementById('cart-count');

    lista.innerHTML = "";

    carrito.forEach((juego) => {
        const li = document.createElement('li');
        li.textContent = `${juego.nombre} - $${juego.precio}`;
        lista.appendChild(li);
    });

    displayTotal.textContent = total.toFixed(2);
    displayCount.textContent = carrito.length;
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("¡Tu carrito está vacío! Elige un juego primero.");
        return;
    }
    
    alert("🚀 Procesando compra de " + carrito.length + " artículos...\nTotal a pagar: $" + total.toFixed(2));
    
    carrito = [];
    total = 0;
    actualizarInterfaz();
}