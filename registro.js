document.addEventListener('DOMContentLoaded', function() {
    // Mostrar resumen de compra
    mostrarResumenCompra();
    
    // Mostrar/ocultar datos de tarjeta según método de pago
    document.getElementById('metodo-pago').addEventListener('change', function() {
        const datosTarjeta = document.getElementById('datos-tarjeta');
        if (this.value === 'tarjeta') {
            datosTarjeta.style.display = 'block';
        } else {
            datosTarjeta.style.display = 'none';
        }
    });
    
    // Validar formulario antes de enviar
    document.getElementById('formulario-registro').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormulario()) {
            // Aquí podrías agregar código para enviar los datos al servidor
            // Por ahora solo mostramos un mensaje
            alert('¡Compra registrada con éxito! Serás redirigido a la página de confirmación.');
            
            // Limpiar carrito después de la compra
            localStorage.removeItem('carrito');
            
            // Redirigir (en un caso real esto lo haría el servidor)
            window.location.href = 'confirmacion.html';
        }
    });
});

function mostrarResumenCompra() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const resumenProductos = document.getElementById('resumen-productos');
    const resumenTotal = document.getElementById('resumen-total');
    
    resumenProductos.innerHTML = '';
    
    if (carrito.length === 0) {
        resumenProductos.innerHTML = '<p>No hay productos en tu carrito</p>';
        resumenTotal.textContent = '$0.00';
    } else {
        let total = 0;
        
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'resumen-item';
            itemElement.innerHTML = `
                <p>${item.nombre} x ${item.cantidad}</p>
                <p>$${subtotal.toFixed(2)}</p>
            `;
            
            resumenProductos.appendChild(itemElement);
            
            // Agregar campo oculto para el producto
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = 'productos';
            input.value = item.id;
            document.getElementById('formulario-registro').appendChild(input);
        });
        
        resumenTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function validarFormulario() {
    // Validaciones básicas
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const tipoInstalacion = document.getElementById('tipo-instalacion').value;
    const metodoPago = document.getElementById('metodo-pago').value;
    const terminos = document.getElementById('terminos').checked;
    
    if (!nombre || !email || !telefono || !direccion || !tipoInstalacion || !metodoPago || !terminos) {
        alert('Por favor complete todos los campos obligatorios y acepte los términos.');
        return false;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor ingrese un correo electrónico válido.');
        return false;
    }
    
    // Validar datos de tarjeta si es necesario
    if (metodoPago === 'tarjeta') {
        const numeroTarjeta = document.getElementById('numero-tarjeta').value.replace(/\s/g, '');
        const vencimiento = document.getElementById('vencimiento').value;
        const cvv = document.getElementById('cvv').value;
        const nombreTarjeta = document.getElementById('nombre-tarjeta').value.trim();
        
        if (!numeroTarjeta || !vencimiento || !cvv || !nombreTarjeta) {
            alert('Por favor complete todos los datos de la tarjeta.');
            return false;
        }
        
        // Validar número de tarjeta (simplificado)
        if (numeroTarjeta.length < 13 || numeroTarjeta.length > 19 || !/^\d+$/.test(numeroTarjeta)) {
            alert('El número de tarjeta no es válido.');
            return false;
        }
        
        // Validar vencimiento (MM/AA)
        if (!/^\d{2}\/\d{2}$/.test(vencimiento)) {
            alert('El formato de vencimiento debe ser MM/AA.');
            return false;
        }
        
        // Validar CVV
        if (cvv.length < 3 || cvv.length > 4 || !/^\d+$/.test(cvv)) {
            alert('El CVV debe tener 3 o 4 dígitos.');
            return false;
        }
    }
    
    return true;
}