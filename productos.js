/* productos.js - Base de datos central de productos de Esencia y Color */

const PRODUCTOS = [
  // ──────────────────────────────────────────────
  // ALEBRIJES
  // ──────────────────────────────────────────────
  {
    id: "alebrije-001",
    categoria: "alebrijes",
    nombre: "Alebrije Venado",
    descripcion: "Alebrije tallado en madera de copal, pintado a mano con motivos tradicionales. Pieza única y decorativa.",
    descripcionLarga: "Esta hermosa pieza de alebrije representa un venado, tallada en madera de copal por artesanos de San Antonio Arrazola. Cada detalle está pintado a mano con pigmentos naturales, haciendo de cada pieza una obra única. El venado simboliza la conexión con la naturaleza y la espiritualidad en la cultura oaxaqueña.",
    precio: 1250,
    precioTexto: "$1,250 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "2 días",
    imagen: "img/prod-alebrije.jpg",
    fotos: [
      "img/prod-alebrije.jpg",
      "img/prod-alebrije-2.jpg",
      "img/prod-alebrije-3.jpg"
    ],
    incluye: ["Alebrije tallado en madera de copal", "Pintura a mano", "Certificado de autenticidad", "Caja de regalo"],
    tags: ["alebrije", "venado", "madera", "artesanal", "oaxaca"]
  },
  {
    id: "alebrije-002",
    categoria: "alebrijes",
    nombre: "Alebrije Coyote",
    descripcion: "Alebrije de coyote tallado en madera de copal, decorado con pintura acrílica. Pieza artesanal única.",
    descripcionLarga: "El coyote es una figura importante en la mitología oaxaqueña. Este alebrije, tallado a mano en madera de copal, captura la esencia de este animal con colores vibrantes y detalles minuciosos. Cada pieza es única y viene con su certificado de autenticidad.",
    precio: 1100,
    precioTexto: "$1,100 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "2 días",
    imagen: "img/prod-alebrije2.jpg",
    fotos: [
      "img/prod-alebrije2.jpg",
      "img/prod-alebrije2-2.jpg"
    ],
    incluye: ["Alebrije tallado en madera de copal", "Pintura a mano", "Certificado de autenticidad"],
    tags: ["alebrije", "coyote", "madera", "artesanal"]
  },

  // ──────────────────────────────────────────────
  // CERÁMICA - TAZAS
  // ──────────────────────────────────────────────
  {
    id: "taza-001",
    categoria: "ceramica",
    nombre: "Taza de Barro Decorada",
    descripcion: "Taza artesanal de barro negro decorada a mano con motivos florales tradicionales de Oaxaca.",
    descripcionLarga: "Elaborada en barro negro de San Bartolo Coyotepec, esta taza es un ejemplo de la cerámica tradicional oaxaqueña. Cada taza es pintada a mano por artesanas locales con motivos florales que representan la riqueza natural de la región. Ideal para disfrutar tu café, té o chocolate caliente.",
    precio: 320,
    precioTexto: "$320 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-taza.jpg",
    fotos: [
      "img/prod-taza.jpg",
      "img/prod-taza-2.jpg",
      "img/prod-taza-3.jpg",
      "img/prod-taza-4.jpg"
    ],
    incluye: ["Taza de barro negro", "Decoración pintada a mano", "Caja de regalo"],
    tags: ["taza", "barro", "ceramica", "oaxaca", "cafe"],
    especificaciones: {
      capacidad: "350 ml",
      material: "Barro negro",
      altura: "10 cm",
      diametro: "9 cm",
      peso: "280 g"
    },
    cuidados: [
      "Lavar a mano con agua y jabón suave",
      "No meter al microondas",
      "No meter al lavavajillas",
      "Secar con paño suave",
      "Evitar golpes y caídas"
    ]
  },
  {
    id: "cuenco-001",
    categoria: "ceramica",
    nombre: "Cuenco Decorado",
    descripcion: "Cuenco de barro decorado con motivos geométricos tradicionales. Perfecto para servir o como pieza decorativa.",
    descripcionLarga: "Este cuenco de barro es una pieza versátil que puedes usar tanto para servir alimentos como para decorar tu hogar. Los motivos geométricos pintados a mano representan la cosmovisión zapoteca y cada pieza es única.",
    precio: 460,
    precioTexto: "$460 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-cuenco.jpg",
    fotos: [
      "img/prod-cuenco.jpg",
      "img/prod-cuenco-2.jpg"
    ],
    incluye: ["Cuenco de barro", "Decoración pintada a mano"],
    tags: ["cuenco", "barro", "ceramica", "decoracion"]
  },
  {
    id: "jarra-001",
    categoria: "ceramica",
    nombre: "Jarra de Barro",
    descripcion: "Jarra artesanal de barro para agua o decoración. Capacidad 1 litro, pintada a mano con motivos tradicionales.",
    descripcionLarga: "Perfecta para servir agua fresca o como elemento decorativo en tu cocina. Esta jarra de barro mantiene los líquidos frescos por más tiempo gracias a las propiedades naturales del barro. Decorada con motivos tradicionales pintados a mano.",
    precio: 540,
    precioTexto: "$540 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-jarra.jpg",
    fotos: ["img/prod-jarra.jpg"],
    incluye: ["Jarra de barro", "Decoración pintada a mano"],
    tags: ["jarra", "barro", "ceramica", "agua"]
  },
  {
    id: "plato-001",
    categoria: "ceramica",
    nombre: "Plato Decorado",
    descripcion: "Plato decorativo de barro pintado a mano con motivos florales. Ideal para colgar en la pared o servir.",
    descripcionLarga: "Este plato decorativo es una muestra del arte cerámico oaxaqueño. Puede usarse como vajilla o como pieza decorativa para colgar en la pared. Los motivos florales representan la biodiversidad de la región.",
    precio: 380,
    precioTexto: "$380 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-plato.jpg",
    fotos: ["img/prod-plato.jpg"],
    incluye: ["Plato decorativo de barro"],
    tags: ["plato", "barro", "ceramica", "decorativo"]
  },

  // ──────────────────────────────────────────────
  // TEXTILES
  // ──────────────────────────────────────────────
  {
    id: "bolsa-001",
    categoria: "textiles",
    nombre: "Bolsa Tejida Flores",
    descripcion: "Bolsa artesanal tejida a mano con fibras naturales, decorada con bordados florales. Tamaño mediano.",
    descripcionLarga: "Esta bolsa es tejida en telar de cintura por artesanas de Teotitlán del Valle. Los bordados florales se realizan a mano y representan la conexión con la naturaleza. Perfecta para el día a día o como accesorio especial.",
    precio: 980,
    precioTexto: "$980 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "2 días",
    imagen: "img/prod-bolsa.jpg",
    fotos: [
      "img/prod-bolsa.jpg",
      "img/prod-bolsa-2.jpg"
    ],
    incluye: ["Bolsa tejida a mano", "Bordados florales"],
    tags: ["bolsa", "textil", "bordado", "tejido", "accesorio"]
  },
  {
    id: "bolsa-002",
    categoria: "textiles",
    nombre: "Bolsa Pequeña Bordada",
    descripcion: "Bolsa pequeña bordada a mano con motivos tradicionales. Ideal para llevar lo esencial.",
    descripcionLarga: "Una versión más pequeña de nuestras bolsas artesanales, perfecta para llevar tu celular, llaves y cartera. Los bordados son realizados por artesanas de la región y cada pieza es única.",
    precio: 350,
    precioTexto: "$350 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "2 días",
    imagen: "img/prod-bolsa2.jpg",
    fotos: ["img/prod-bolsa2.jpg"],
    incluye: ["Bolsa pequeña bordada"],
    tags: ["bolsa", "pequeña", "bordado", "accesorio"]
  },
  {
    id: "cojin-001",
    categoria: "textiles",
    nombre: "Cojín Bordado",
    descripcion: "Cojín decorativo con bordado tradicional oaxaqueño. Incluye funda y relleno.",
    descripcionLarga: "Este cojín añadirá un toque de color y tradición a tu sala o recámara. El bordado es realizado a mano por artesanas de la región y representa elementos de la naturaleza. Incluye funda y relleno de alta calidad.",
    precio: 620,
    precioTexto: "$620 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "2 días",
    imagen: "img/prod-cojin.jpg",
    fotos: ["img/prod-cojin.jpg"],
    incluye: ["Funda de cojín con bordado", "Relleno"],
    tags: ["cojin", "textil", "bordado", "decoracion"]
  },
  {
    id: "tapiz-001",
    categoria: "textiles",
    nombre: "Tapiz Artesanal",
    descripcion: "Tapiz tejido en telar tradicional con lana de oveja. Medidas 60x80 cm.",
    descripcionLarga: "Este tapiz es tejido en telar de pedal por maestros tejedores de Teotitlán del Valle. Utilizan lana de oveja teñida con tintes naturales. Perfecto como tapete o pieza de pared.",
    precio: 1200,
    precioTexto: "$1,200 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "3 días",
    imagen: "img/prod-tapiz.jpg",
    fotos: ["img/prod-tapiz.jpg"],
    incluye: ["Tapiz tejido a mano", "Lana de oveja"],
    tags: ["tapiz", "textil", "tejido", "decoracion"]
  },

  // ──────────────────────────────────────────────
  // DECORACIÓN
  // ──────────────────────────────────────────────
  {
    id: "florero-001",
    categoria: "decoracion",
    nombre: "Florero de Barro",
    descripcion: "Florero de barro pintado a mano con motivos florales. Altura 25 cm.",
    descripcionLarga: "Este elegante florero es perfecto para lucir tus flores favoritas. Elaborado en barro y pintado a mano, cada pieza tiene su propio carácter. Ideal para centros de mesa o decoración de interiores.",
    precio: 540,
    precioTexto: "$540 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-florero.jpg",
    fotos: ["img/prod-florero.jpg"],
    incluye: ["Florero de barro"],
    tags: ["florero", "barro", "decoracion", "flores"]
  },
  {
    id: "cruz-001",
    categoria: "decoracion",
    nombre: "Cruz Decorada",
    descripcion: "Cruz decorativa de barro pintada a mano con motivos religiosos tradicionales.",
    descripcionLarga: "Esta cruz decorativa es una muestra del arte sacro oaxaqueño. Pintada a mano con colores vibrantes, es perfecta como pieza de devoción o decoración.",
    precio: 290,
    precioTexto: "$290 MXN",
    unidad: "pieza",
    disponible: true,
    anticipacion: "1 día",
    imagen: "img/prod-cruz.jpg",
    fotos: ["img/prod-cruz.jpg"],
    incluye: ["Cruz decorativa de barro"],
    tags: ["cruz", "barro", "decoracion", "religioso"]
  }
];

/* ── Funciones de utilidad ──────────────────────────────── */

// Obtener producto por ID
function getProductoById(id) {
  return PRODUCTOS.find(p => p.id === id) || null;
}

// Obtener productos por categoría
function getProductosByCategoria(categoria) {
  if (categoria === 'todos') return PRODUCTOS;
  return PRODUCTOS.filter(p => p.categoria === categoria);
}

// Obtener productos destacados (primeros 4 para home)
function getProductosDestacados(limite = 4) {
  return PRODUCTOS.slice(0, limite);
}

// Buscar productos por texto
function buscarProductos(query) {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTOS;
  return PRODUCTOS.filter(p =>
    p.nombre.toLowerCase().includes(q) ||
    p.descripcion.toLowerCase().includes(q) ||
    (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
  );
}

// Renderizar tarjeta de producto (HTML)
function renderProductCard(producto) {
  return `
    <div class="product-card" data-id="${producto.id}" data-categoria="${producto.categoria}">
      <div class="pimg">
        <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
      </div>
      <div class="pinfo">
        <h3>${producto.nombre}</h3>
        <div class="pfoot">
          <span class="price">${producto.precioTexto}</span>
          <button class="btn-cart-sm" onclick="event.stopPropagation(); agregarAlCarrito({ id: '${producto.id}', nombre: '${producto.nombre.replace(/'/g, "\\'")}', precio: ${producto.precio}, imagen: '${producto.imagen}' }, 1)">
            <i class="bi bi-cart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Renderizar galería de productos (grid)
function renderProductGrid(containerId, productos) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  if (!productos || productos.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-emoji-frown" style="font-size: 3rem; color: var(--border);"></i>
        <h4 class="mt-3">No se encontraron productos</h4>
        <p class="text-secondary">Intenta con otra categoría o búsqueda</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = productos.map(producto => `
    <div class="col-md-6 col-lg-3">
      <a href="detalle-producto.html?id=${producto.id}" class="product-card text-decoration-none">
        <div class="pimg">
          <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
        </div>
        <div class="pinfo">
          <h3>${producto.nombre}</h3>
          <div class="pfoot">
            <span class="price">${producto.precioTexto}</span>
            <button class="btn-cart-sm" onclick="event.preventDefault(); event.stopPropagation(); agregarAlCarrito({ id: '${producto.id}', nombre: '${producto.nombre.replace(/'/g, "\\'")}', precio: ${producto.precio}, imagen: '${producto.imagen}' }, 1)">
              <i class="bi bi-cart"></i>
            </button>
          </div>
        </div>
      </a>
    </div>
  `).join('');
}