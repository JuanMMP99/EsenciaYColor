/* header-footer.js — inyecta el header y footer en cada página */
/* Versión con Bootstrap 5 y Bootstrap Icons */

function getHeader(activePage) {
  return `
<header>
  <nav class="navbar navbar-expand-lg">
    <div class="container nav-inner">
      <a href="index.html" class="navbar-brand logo">
        <div class="logo-text">
          <span class="logo-line1"><span class="e">E</span>sencia</span>
          <span class="logo-line2">y <span class="c">C</span>olor</span>
          <span class="logo-sub">· Artesanías Oaxaqueñas ·</span>
        </div>
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarMain">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link" href="index.html" data-page="index.html" ${activePage==='index.html' ? 'active' : ''}>Inicio</a></li>
          <li class="nav-item"><a class="nav-link" href="productos.html" data-page="productos.html" ${activePage==='productos.html' ? 'active' : ''}>Productos</a></li>
          <li class="nav-item"><a class="nav-link" href="nosotros.html" data-page="nosotros.html" ${activePage==='nosotros.html' ? 'active' : ''}>Nosotros</a></li>
          <li class="nav-item"><a class="nav-link" href="visitanos.html" data-page="visitanos.html" ${activePage==='visitanos.html' ? 'active' : ''}>Visítanos</a></li>
          <li class="nav-item"><a class="nav-link" href="galeria.html" data-page="galeria.html" ${activePage==='galeria.html' ? 'active' : ''}>Galería</a></li>
          <li class="nav-item"><a class="nav-link" href="contacto.html" data-page="contacto.html" ${activePage==='contacto.html' ? 'active' : ''}>Contacto</a></li>
        </ul>
      </div>

      <div class="nav-icons d-flex gap-3 align-items-center">
        <button class="nav-icon btn btn-link p-0" title="Buscar"><i class="bi bi-search"></i></button>
        <button class="nav-icon btn btn-link p-0" title="Mi cuenta"><i class="bi bi-person"></i></button>
        <a href="carrito.html" title="Carrito" class="nav-icon btn btn-link p-0 position-relative">
          <i class="bi bi-cart"></i>
          <span class="cart-badge position-absolute top-0 start-100 translate-middle badge rounded-pill bg-rosa" style="display: none;">0</span>
        </a>
      </div>
    </div>
  </nav>
</header>`;
}

function getFooter() {
  return `
<footer>
  <div class="container footer-inner">
    <div class="row g-4">
      <div class="col-md-6 col-lg-4 footer-brand">
        <div class="footer-logo logo-text">
          <span class="logo-line1"><span class="e" style="color:var(--naranja)">E</span>sencia</span>
          <span class="logo-line2">y <span class="c">C</span>olor</span>
          <span class="logo-sub">· Artesanías Oaxaqueñas ·</span>
        </div>
        <p>Artesanías oaxaqueñas hechas a mano con amor, tradición y mucho color.</p>
        <div class="social-links">
          <a href="${SITE.instagramUrl}" target="_blank" title="Instagram"><i class="bi bi-instagram"></i></a>
          <a href="${SITE.facebookUrl}"  target="_blank" title="Facebook"><i class="bi bi-facebook"></i></a>
          <a href="${WA_LINK}"           target="_blank" title="WhatsApp"><i class="bi bi-whatsapp"></i></a>
        </div>
      </div>

      <div class="col-md-6 col-lg-2 footer-col">
        <h4>Navegación</h4>
        <ul>
          <li><a href="index.html">Inicio</a></li>
          <li><a href="productos.html">Productos</a></li>
          <li><a href="nosotros.html">Nosotros</a></li>
          <li><a href="visitanos.html">Visítanos</a></li>
          <li><a href="galeria.html">Galería</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul>
      </div>

      <div class="col-md-6 col-lg-3 footer-col">
        <h4>Ayuda</h4>
        <ul>
          <li><a href="#">Preguntas frecuentes</a></li>
          <li><a href="#">Envíos y devoluciones</a></li>
          <li><a href="#">Políticas de privacidad</a></li>
          <li><a href="#">Términos y condiciones</a></li>
        </ul>
      </div>

      <div class="col-md-6 col-lg-3 footer-col">
        <h4>Contacto</h4>
        <div class="footer-contact-row"><i class="bi bi-telephone-fill"></i>${SITE.whatsapp.numeroDisplay}</div>
        <div class="footer-contact-row"><i class="bi bi-envelope-fill"></i>${SITE.correo}</div>
        <div class="footer-contact-row"><i class="bi bi-geo-alt-fill"></i>${SITE.direccion.ciudad}</div>
        <div style="margin-top:18px;">
          <span class="newsletter-label">Suscríbete a nuestro boletín</span>
          <form class="newsletter-form">
            <input type="email" placeholder="Tu correo electrónico" />
            <button type="submit">Suscribirme</button>
          </form>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bottom text-center">
    © ${SITE.anio} Esencia y Color. Todos los derechos reservados.
  </div>
</footer>

<a href="${WA_LINK}" id="wa-fab" class="wa-fab" target="_blank" title="Escríbenos por WhatsApp">
  <i class="bi bi-whatsapp"></i>
</a>`;
}

// Auto-inject en elementos con los ids correctos
document.addEventListener('DOMContentLoaded', () => {
  const hdrEl = document.getElementById('site-header');
  const ftrEl = document.getElementById('site-footer');
  const page  = location.pathname.split('/').pop() || 'index.html';
  if (hdrEl) hdrEl.innerHTML = getHeader(page);
  if (ftrEl) ftrEl.innerHTML = getFooter();
  
  // Inicializar navbar toggler de Bootstrap después de inyectar
  if (typeof bootstrap !== 'undefined') {
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarToggler) {
      new bootstrap.Collapse(document.querySelector('#navbarMain'), {
        toggle: false
      });
    }
  }
});