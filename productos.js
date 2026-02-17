document.addEventListener('DOMContentLoaded', function() {
    // Inicializar carrito desde localStorage
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    actualizarContadorCarrito();
    
    // Manejar botones "Añadir al carrito"
    document.querySelectorAll('.agregar-carrito').forEach(btn => {
        btn.addEventListener('click', function() {
            const productoId = this.getAttribute('data-id');
            const producto = {
                id: productoId,
                nombre: this.parentElement.querySelector('h3').textContent,
                precio: parseFloat(this.parentElement.querySelector('.precio').textContent.replace('$', '')),
                cantidad: 1
            };
            
            // Verificar si el producto ya está en el carrito
            const existe = carrito.find(p => p.id === productoId);
            if (existe) {
                existe.cantidad += 1;
            } else {
                carrito.push(producto);
            }
            
            // Guardar en localStorage
            localStorage.setItem('carrito', JSON.stringify(carrito));
            actualizarContadorCarrito();
            
            // Mostrar feedback
            alert(`¡${producto.nombre} añadido al carrito!`);
        });
    });
    
    // Manejar clic en el ícono del carrito
    document.getElementById('carrito-link').addEventListener('click', function(e) {
        e.preventDefault();
        mostrarCarrito();
    });
    
    // Cerrar modal del carrito
    document.querySelector('.cerrar-carrito').addEventListener('click', function() {
        document.getElementById('carrito-modal').style.display = 'none';
    });
    
    // Mostrar productos según filtro
    document.querySelectorAll('.btn-filtro').forEach(btn => {
        btn.addEventListener('click', function() {
            const categoria = this.getAttribute('data-categoria');
            
            // Actualizar botones activos
            document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar productos
            document.querySelectorAll('.producto').forEach(producto => {
                if (categoria === 'todos' || producto.getAttribute('data-categoria') === categoria) {
                    producto.style.display = 'block';
                } else {
                    producto.style.display = 'none';
                }
            });
        });
    });
    
    // Cargar parámetros de URL para compra directa
    const urlParams = new URLSearchParams(window.location.search);
    const productoId = urlParams.get('producto');
    if (productoId) {
        // Aquí podrías cargar el producto directamente en el carrito
    }
});

function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const carritoItems = document.getElementById('carrito-items');
    const carritoTotal = document.getElementById('carrito-total');
    
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p>Tu carrito está vacío</p>';
        carritoTotal.textContent = '$0.00';
    } else {
        let total = 0;
        
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'carrito-item';
            itemElement.innerHTML = `
                <div class="item-info">
                    <h4>${item.nombre}</h4>
                    <p>$${item.precio.toFixed(2)} x ${item.cantidad}</p>
                </div>
                <div class="item-subtotal">$${subtotal.toFixed(2)}</div>
            `;
            
            carritoItems.appendChild(itemElement);
        });
        
        carritoTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    document.getElementById('carrito-modal').style.display = 'block';
}

function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    document.getElementById('carrito-count').textContent = totalItems;
}