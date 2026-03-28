export const obtenerDatos = async (url) => {
    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error("No se pudo cargar la base de datos");
        return await resp.json();
    } catch (err) {
        Swal.fire("Error", err.message, "error");
    }
};

export const formatearMoneda = (valor) => {
    return valor.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
};