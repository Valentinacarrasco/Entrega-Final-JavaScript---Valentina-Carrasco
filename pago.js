let carrito = JSON.parse(localStorage.getItem('carrito'))

function calcularTotal() {
    return carrito.reduce((acc, producto) => acc + (Number(producto.precio) * Number(producto.cantidad)), 0)
}

function resumenPago() {
    const productosAPagar = document.querySelector('.resumen-productos')
    const totalPago = document.getElementById('total-pago')

    productosAPagar.innerHTML = carrito.map(producto => `
        <div class="producto-final">
            <img class="imagen" src="${producto.imagen}" alt="">
            <div class='datos-producto'>
                <h4>${producto.descripcion}</h4>
                <div class='cantidad'>
                    <p>Cantidad:${producto.cantidad}</p>
                </div>
                <h5>Subtotal: $${(producto.precio * producto.cantidad).toLocaleString('es-CL')}</h5>
            </div>
        </div>`).join('')
    let total = calcularTotal()
    totalPago.textContent = `Total: $${total.toLocaleString('es-CL')}`
}

document.addEventListener('DOMContentLoaded', () => {
    resumenPago()

    const formPago = document.querySelector('#form-pago')
    formPago.addEventListener('submit', (e) => {
        e.preventDefault()

        const nombreCliente = document.getElementById('nombre-cliente').value

        Swal.fire({
            icon: "success",
            title: "¡Compra realizada!",
            text: `Gracias por tu compra ${nombreCliente}, pronto recibirás un correo para programar el envío.`,
            confirmButtonColor: "#291d44",
            color: '#FFFFFF',
            iconColor: '#291d44',
            background: '#9b7b6d',
            customClass: {
                popup: 'estilos-alerta'
            }
        })
        .then(() => {
        localStorage.removeItem("carrito")
        carrito = []
        window.location.href = "../index.html"
        })
    })
})
