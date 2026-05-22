// ══════════════════════════════════════════════════════
//  ESENCIA Y COLOR — Configuración global del sitio
//  Versión con Bootstrap Icons
// ══════════════════════════════════════════════════════

const SITE = {
  nombre: "Esencia y Color",
  slogan: "Artesanías oaxaqueñas hechas a mano con amor, tradición y mucho color.",
  subtagline: "· Artesanías Oaxaqueñas ·",

  // ── Contacto ─────────────────────────────────────────
  whatsapp: {
    numero: "9511234567",          // sin espacios ni guiones ni +52
    numeroDisplay: "951 123 4567",
    mensaje: "Hola, me gustaría obtener más información sobre sus productos.",
  },
  correo: "hola@esenciaycolor.oax",
  instagram: "@esenciaycolor.oax",
  instagramUrl: "https://instagram.com/esenciaycolor.oax",
  facebookUrl:  "https://facebook.com/esenciaycolor",

  // ── Dirección física ─────────────────────────────────
  direccion: {
    calle:      "Calle Reforma 123, Centro Histórico",
    ciudad:     "Oaxaca de Juárez, Oaxaca, México",
    cp:         "C.P. 68000",
    googleMaps: "https://maps.google.com/?q=Oaxaca+de+Juarez",
    embedMap:   "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15148.63!2d-96.7266!3d17.0669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c722b5b9ed6e45%3A0x4c2fe3e47f6b1e1e!2sOaxaca%20de%20Ju%C3%A1rez!5e0!3m2!1ses!2smx!4v1234567890",
  },

  // ── Horarios ─────────────────────────────────────────
  horario: {
    semana:  "Lunes a Sábado: 10:00 am – 7:00 pm",
    domingo: "Domingo: 11:00 am – 5:00 pm",
  },

  // ── Footer legal ─────────────────────────────────────
  anio: new Date().getFullYear(),
};

// WhatsApp link listo para usar
const WA_LINK = `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(SITE.whatsapp.mensaje)}`;

/* ── Helpers que se inicializan en todas las páginas ── */

function initWhatsAppFab() {
  const fab = document.getElementById("wa-fab");
  if (fab) fab.href = WA_LINK;
}

function initActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[data-page]").forEach(a => {
    if (a.getAttribute("data-page") === page) a.classList.add("active");
  });
}

function initHeaderScroll() {
  const hdr = document.querySelector("header");
  if (!hdr) return;
  window.addEventListener("scroll", () => {
    hdr.style.boxShadow = window.scrollY > 10
      ? "0 2px 14px rgba(0,0,0,.13)"
      : "0 1px 6px rgba(0,0,0,.08)";
  });
}

function initNewsletter() {
  document.querySelectorAll(".newsletter-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const inp = form.querySelector("input[type=email]");
      if (inp && inp.value.includes("@")) {
        alert("¡Gracias por suscribirte! 🌿");
        inp.value = "";
      } else {
        inp && inp.focus();
      }
    });
  });
}

// Cart badge (global)
let cartCount = 0;
function updateCartBadge(delta = 1) {
  cartCount += delta;
  document.querySelectorAll(".cart-badge").forEach(b => { b.textContent = cartCount; });
}

document.addEventListener("DOMContentLoaded", () => {
  initWhatsAppFab();
  initActiveNav();
  initHeaderScroll();
  initNewsletter();
});