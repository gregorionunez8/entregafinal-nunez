import { obtenerDatos, formatearMoneda } from './utilidades.js';
import { carrito, agregarProducto, eliminarDelCarrito, guardarCarrito } from './carrito.js';

const d = document;
const contenedor = d.getElementById('contenedor-productos');
const countBadge = d.getElementById('carrito-count');
const listaCarritoUI = d.getElementById('items-carrito-lista');
const totalUI = d.getElementById('total-carrito');
const modalInstancia = new bootstrap.Modal(d.getElementById('modalCarrito'));

const actualizarUI = () => {
    countBadge.innerText = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    listaCarritoUI.innerHTML = '';
    
    carrito.forEach(item => {
        const div = d.createElement('div');
        div.className = 'd-flex justify-content-between align-items-center mb-2 p-2 border-bottom';
        div.innerHTML = `
            <div>
                <h6>${item.nombre} x ${item.cantidad}</h6>
                <small>${formatearMoneda(item.precio * item.cantidad)}</small>
            </div>
            <button class="btn btn-sm btn-danger btn-eliminar" data-id="${item.id}">Eliminar</button>
        `;
        listaCarritoUI.appendChild(div);
    });

    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    totalUI.innerText = total.toLocaleString('es-AR');
};

// Carga Inicial
d.addEventListener('DOMContentLoaded', async () => {
    const productos = await obtenerDatos('./data/productos.json');
    
    productos.forEach(p => {
        const col = d.createElement('div');
        col.className = 'col-md-3';
        col.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${p.nombre}</h5>
                    <p class="card-text text-primary fw-bold">${formatearMoneda(p.precio)}</p>
                    <button class="btn btn-dark mt-auto btn-agregar" data-id="${p.id}">Añadir al carrito</button>
                </div>
            </div>
        `;
        contenedor.appendChild(col);
    });

    // Eventos (Delegación de eventos)
    d.addEventListener('click', e => {
        if (e.target.classList.contains('btn-agregar')) {
            const id = parseInt(e.target.dataset.id);
            const prod = productos.find(x => x.id === id);
            agregarProducto(prod);
            actualizarUI();
            Swal.fire({
                title: 'Agregado',
                text: `${prod.nombre} está en tu carrito`,
                icon: 'success',
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 2000
            });
        }

        if (e.target.classList.contains('btn-eliminar')) {
            eliminarDelCarrito(parseInt(e.target.dataset.id));
            actualizarUI();
        }
    });

    d.getElementById('btn-ver-carrito').onclick = () => modalInstancia.show();
    
    d.getElementById('vaciar-carrito').onclick = () => {
        carrito.length = 0;
        guardarCarrito();
        actualizarUI();
        modalInstancia.hide();
    };

    d.getElementById('finalizar-compra').onclick = () => {
        if (carrito.length === 0) return Swal.fire("Vacío", "No hay productos", "warning");
        
        Swal.fire("¡Compra Exitosa!", "Pronto recibirás tus productos", "success");
        carrito.length = 0;
        guardarCarrito();
        actualizarUI();
        modalInstancia.hide();
    };

    actualizarUI();
});