const API_URL = "https://69d796e49c5ebb0918c7ff70.mockapi.io/productos";

// Consultar
const obtenerProductos = () => {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            let filas = data.map(p => `
                <tr>
                    <td>${p.reference}</td>
                    <td>${p.name}</td>
                    <td>${p.price}</td>
                    <td>${p.stock}</td>
                    <td>${p.status}</td>
                    <td>
                        <button onclick="eliminarProducto('${p.reference}')">Eliminar</button>
                        <button onclick="editarProducto('${p.reference}','${p.name}', '${p.price}', '${p.stock}', '${p.status}')">Editar</button>
                    </td>
                </tr>
            `).join("");
            document.getElementById("tabla").innerHTML = filas;
        })
        .catch(error => console.error("Error al obtener productos:", error));
}

// Crear

const crearProducto = () => {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;
    const status = document.getElementById("status").value;
    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price, stock, status })
    })
    .then(() => {
        obtenerProductos();
    })
    .catch(error => console.error("Error al crear producto:", error));
}

// boton para llamar a la funcion crearProducto
const btnGuardar = document.getElementById("btnGuardar");
btnGuardar.addEventListener("click", crearProducto);

// Eliminar
const eliminarProducto = (reference) => {
    fetch(`${API_URL}/${reference}`, {
        method: "DELETE"
    })
    .then(() => {
        obtenerProductos();
    })
    .catch(error => console.error("Error al eliminar producto:", error));
}

// Editar
const editarProducto = (reference, nameActual, priceActual, stockActual, statusActual) => {
    const nuevoName = prompt("Ingrese el nuevo nombre:", nameActual);
    const nuevoPrice = prompt("Ingrese el nuevo precio:", priceActual);
    const nuevoStock = prompt("Ingrese el nuevo stock:", stockActual);
    const nuevoStatus = prompt("Ingrese el nuevo status:", statusActual);
    if (nuevoName && nuevoPrice && nuevoStock && nuevoStatus) {
        fetch(`${API_URL}/${reference}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: nuevoName,
                price: nuevoPrice,
                stock: nuevoStock,
                status: nuevoStatus
            })
        })
        .then(() => {
            obtenerProductos();
        })
        .catch(error => console.error("Error al editar producto:", error));
    } else {
        alert("Todos los campos son obligatorios para editar el producto.");
    }
}

obtenerProductos();