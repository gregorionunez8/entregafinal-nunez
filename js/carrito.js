export let carrito = JSON.parse(localStorage.getItem('carrito_pro')) || [];

export const guardarCarrito = () => {
    localStorage.setItem('carrito_pro', JSON.stringify(carrito));
};

export const agregarProducto = (producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    guardarCarrito();
};

export const eliminarDelCarrito = (id) => {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
};