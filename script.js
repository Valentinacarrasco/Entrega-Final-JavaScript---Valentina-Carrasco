const botonCarrito = document.querySelector('.boton-carrito')
const cuadroCarrito = document.querySelector('.carrito')
const cerrarCarrito = document.querySelector('.cerrar')

botonCarrito.addEventListener('click', () => {
    cuadroCarrito.classList.toggle('mostrar')
})

cerrarCarrito.addEventListener('click', () => {
    cuadroCarrito.classList.toggle('mostrar')
})

const compraActual = document.querySelector('aside .productos-compra')
const cuadroTotal = document.querySelector('.terminar-compra')
const contenedorCuadros = document.getElementById('contenedor-cuadros')

let productos = []
let carrito = JSON.parse(localStorage.getItem('carrito')) || []


function calcularTotal() {
    return carrito.reduce((acc, producto) => acc + (Number(producto.precio) * Number(producto.cantidad)), 0)
}

function actualizarCuadroCarrito() {
    compraActual.innerHTML = ''
    carrito.forEach((elemento, index) => {
        compraActual.innerHTML +=
            `<div class="producto-carrito">
                <img class="imagen" src="${elemento.imagen}" alt="">
                <div class='datos-producto'>
                    <h4>${elemento.descripcion}</h4>
                    <div class='cantidad'>
                        <p>Cantidad:${elemento.cantidad}</p>
                        <button onclick='restar(${index})'><i class="bi bi-dash-circle"></i></button>
                        <button onclick='sumar(${index})'><i class="bi bi-plus-circle"></i></button>
                    </div>
                    <h5>Subtotal: $${(elemento.precio * elemento.cantidad).toLocaleString('es-CL')}</h5>
                </div>
                <div class='vaciar'>
                    <button onclick='eliminar(${index})'><i class="bi bi-trash3"></i></button>
                </div>
            </div>`
    })
    let total = calcularTotal()
    cuadroTotal.innerHTML = `<p>Total: $${total.toLocaleString('es-CL')}</p>
                            <button class="finalizar" onclick="window.location.href='../pages/pago.html'">Finalizar compra</button>`
    if (carrito.length === 0) {
        compraActual.innerHTML = '<h3>No tienes productos agregados</h3>'
        cuadroTotal.innerHTML = ''
    }
    localStorage.setItem('carrito', JSON.stringify(carrito))
}


function sumar(i) {
    carrito[i].cantidad++
    actualizarCuadroCarrito()
}
function restar(i) {
    if (carrito[i].cantidad > 1) {
        carrito[i].cantidad--
    } else {
        carrito.splice(i, 1)
    }
    actualizarCuadroCarrito()
}
function eliminar(i) {
    Swal.fire({
        text: "¿Estás seguro de eliminar este producto?",
        showCancelButton: true,
        background: '#9b7b6d',
        color: '#291d44',
        confirmButtonColor: '#291d44',
        cancelButtonColor: '#9b7b6d',
        confimButtonText: 'Cancelar',
        confirmButtonText: "Eliminar",
        reverseButtons: true,
        customClass: {
            popup: 'estilos-alerta'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            carrito.splice(i, 1)
            actualizarCuadroCarrito()
            Swal.fire({
                text: "Producto eliminado",
                timer: 1000,
                showConfirmButton: false,
                background: '#9b7b6d',
                color: '#291d44',
                customClass: {
                    popup: 'estilos-alerta'
                }
            });
        }
    });
}


function agregarAlCarrito() {
    const botones = document.querySelectorAll('.boton-agregar-producto')
    botones.forEach(boton => {
        boton.addEventListener('click', (evento) => {
            const id = evento.currentTarget.id
            const productoSeleccionado = productos.find((elemento) => elemento.id == id)
            const productoExistente = carrito.find((elemento) => elemento.id == id)
            if (productoExistente) {
                productoExistente.cantidad++
            } else {
                carrito.push({ ...productoSeleccionado, cantidad: 1 })
            }
            actualizarCuadroCarrito()
            Swal.fire({
                icon: 'success',
                title: 'Producto agregado correctamente al carrito',
                toast: true,
                position: 'top-start',
                timer: 1500,
                showConfirmButton: false,
                background: '#9b7b6d',
                color: '#291d44',
                iconColor: '#291d44',
                customClass: {
                    popup: 'estilos-alerta'
                }
            })
        })
    })
}

function listaDeProductos() {
    if (!contenedorCuadros) return
    productos.forEach((element) => {
        contenedorCuadros.innerHTML +=
            `<section class="producto">
                <img class="imagen" src="${element.imagen}" alt="${element.nombre}">
                <h2>${element.nombre}</h2>
                <h4>${element.descripcion}</h4>
                <h3>$${element.precio.toLocaleString('es-CL')}</h3>
                <button class='boton-agregar-producto' id='${element.id}'><i class="bi bi-bag"></i>Agregar al Carrito</button>
            </section>`
    })
    agregarAlCarrito()
}

document.addEventListener('DOMContentLoaded', async () => {
    if (carrito.length > 0) {
        actualizarCuadroCarrito()
    }
    try {
        let res = await fetch('../datos.json')
        let data = await res.json()

        data.forEach(dato => {
            productos.push(dato)
        })
    }
    catch (error) {
        console.log(error)
    }
    listaDeProductos()
})