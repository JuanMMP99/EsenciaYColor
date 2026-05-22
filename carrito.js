/* carrito.js - Lógica del carrito de compras con Bootstrap */

// Clase Producto
class Producto {
  constructor(id, nombre, precio, imagen, cantidad = 1) {
    this.id = id;
    this.nombre = nombre;
    this.precio = parseFloat(precio);
    this.imagen = imagen;
    this.cantidad = cantidad;
  }

  get subtotal() {
    return this.precio * this.cantidad;
  }
}

// Gestor del Carrito
class Carrito {
  constructor() {
    this.items = [];
    this.cargarDeLocalStorage();
  }

  agregar(producto, cantidad = 1) {
    const existente = this.items.find(item => item.id === producto.id);
    
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      producto.cantidad = cantidad;
      this.items.push(producto);
    }
    
    this.guardar();
    this.actualizarBadge();
    return this.obtenerTotalItems();
  }

  eliminar(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.guardar();
    this.actualizarBadge();
  }

  actualizarCantidad(id, nuevaCantidad) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      if (nuevaCantidad <= 0) {
        this.eliminar(id);
      } else {
        item.cantidad = nuevaCantidad;
        this.guardar();
      }
    }
    this.actualizarBadge();
  }

  vaciar() {
    this.items = [];
    this.guardar();
    this.actualizarBadge();
  }

  obtenerTotalItems() {
    return this.items.reduce((total, item) => total + item.cantidad, 0);
  }

  obtenerTotal() {
    return this.items.reduce((total, item) => total + item.subtotal, 0);
  }

  obtenerItems() {
    return [...this.items];
  }

  guardar() {
    localStorage.setItem('carrito', JSON.stringify(this.items.map(item => ({
      id: item.id,
      nombre: item.nombre,
      precio: item.precio,
      imagen: item.imagen,
      cantidad: item.cantidad
    }))));
  }

  cargarDeLocalStorage() {
    const data = localStorage.getItem('carrito');
    if (data) {
      const itemsData = JSON.parse(data);
      this.items = itemsData.map(item => new Producto(
        item.id,
        item.nombre,
        item.precio,
        item.imagen,
        item.cantidad
      ));
      this.actualizarBadge();
    }
  }

  actualizarBadge() {
    const total = this.obtenerTotalItems();
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.textContent = total;
      if (total > 0) {
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    });
  }

  generarMensajeWhatsApp() {
    if (this.items.length === 0) return '';
    
    let mensaje = "🛒 *NUEVO PEDIDO - Esencia y Color* 🛒\n\n";
    mensaje += "*DETALLE DEL PEDIDO:*\n";
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    this.items.forEach((item, index) => {
      mensaje += `*${index + 1}.* ${item.nombre}\n`;
      mensaje += `   Cantidad: ${item.cantidad}\n`;
      mensaje += `   Precio unitario: $${item.precio.toFixed(2)} MXN\n`;
      mensaje += `   Subtotal: $${item.subtotal.toFixed(2)} MXN\n\n`;
    });
    
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n";
    mensaje += `*TOTAL DE PRODUCTOS:* ${this.obtenerTotalItems()}\n`;
    mensaje += `*TOTAL A PAGAR:* $${this.obtenerTotal().toFixed(2)} MXN*\n`;
    mensaje += "━━━━━━━━━━━━━━━━━━━━━━\n\n";
    mensaje += "*DATOS DEL CLIENTE:*\n";
    mensaje += "Por favor, proporcione sus datos para continuar:\n";
    mensaje += "  • Nombre completo:\n";
    mensaje += "  • Dirección de envío:\n";
    mensaje += "  • Teléfono de contacto:\n\n";
    mensaje += "*¡Gracias por tu compra!*\n";
    mensaje += "Un asesor te contactará para confirmar el pedido.";
    
    return mensaje;
  }

  enviarPorWhatsApp() {
    if (this.items.length === 0) {
      this.mostrarAlerta('No hay productos en el carrito', 'warning');
      return false;
    }
    
    const mensaje = this.generarMensajeWhatsApp();
    const url = `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
    return true;
  }

  mostrarAlerta(mensaje, tipo = 'success') {
    // Crear toast de Bootstrap
    const toastHtml = `
      <div class="position-fixed bottom-0 end-0 p-3" style="z-index: 1100">
        <div class="toast align-items-center text-white bg-${tipo === 'success' ? 'success' : 'warning'} border-0 show" role="alert" data-bs-autohide="true" data-bs-delay="3000">
          <div class="d-flex">
            <div class="toast-body">
              <i class="bi bi-${tipo === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'} me-2"></i>
              ${mensaje}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
          </div>
        </div>
      </div>
    `;
    
    const container = document.createElement('div');
    container.innerHTML = toastHtml;
    document.body.appendChild(container);
    
    // Inicializar toast de Bootstrap
    const toastElement = container.querySelector('.toast');
    const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 3000 });
    toast.show();
    
    // Remover después de cerrar
    toastElement.addEventListener('hidden.bs.toast', () => {
      container.remove();
    });
  }
}

// Instancia global del carrito
let carrito = null;

// Inicializar carrito cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  carrito = new Carrito();
  // Exponer globalmente
  window.carrito = carrito;
  window.agregarAlCarrito = agregarAlCarrito;
});

// Función para agregar producto desde cualquier página
function agregarAlCarrito(productoData, cantidad = 1) {
  if (!carrito) {
    console.error('Carrito no inicializado');
    return;
  }
  
  const producto = new Producto(
    productoData.id,
    productoData.nombre,
    productoData.precio,
    productoData.imagen,
    cantidad
  );
  
  const totalItems = carrito.agregar(producto, cantidad);
  carrito.mostrarAlerta(`${producto.nombre} agregado al carrito`, 'success');
  
  return totalItems;
}

// Función para agregar desde detalle de producto (con cantidad variable)
function agregarAlCarritoConCantidad(id, nombre, precio, imagen, cantidad) {
  agregarAlCarrito({
    id: id,
    nombre: nombre,
    precio: precio,
    imagen: imagen
  }, cantidad);
}