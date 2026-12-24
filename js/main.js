// Año automático en el footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Cerrar menú al hacer clic en un enlace
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });
}

// Filtro de categorías del catálogo
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach((card) => {
      const match = filter === 'todos' || card.dataset.category === filter;
      card.style.display = match ? 'flex' : 'none';
    });
  });
});

// Autocompletar producto al hacer clic en una tarjeta
const productSelect = document.getElementById('productoInteres');
const productLinks = document.querySelectorAll('.select-product');

productLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const selectedProduct = link.dataset.product;
    if (productSelect && selectedProduct) {
      productSelect.value = selectedProduct;
    }
  });
});

// Enviar formulario formateado a WhatsApp
const quoteForm = document.getElementById('quoteForm');
const WHATSAPP_NUMBER = '51922943281'; // Cambia por tu número sin espacios ni "+"

if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombreCliente').value.trim();
    const ruc = document.getElementById('rucEmpresa').value.trim() || 'No especificado';
    const direccion = document.getElementById('direccion').value.trim();
    const provincia = document.getElementById('provincia').value.trim();
    const distrito = document.getElementById('distrito').value.trim();
    const producto = document.getElementById('productoInteres').value;

    const mensaje = [
      'Hola *ACCESPART S.A.C.*, deseo solicitar una cotización:',
      '',
      `*Nombre:* ${nombre}`,
      `*RUC:* ${ruc}`,
      `*Dirección:* ${direccion}`,
      `*Provincia:* ${provincia}`,
      `*Distrito:* ${distrito}`,
      `*Producto de interés:* ${producto}`
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener');
  });
}

// enfocar el primer campo al llegar por cualquier botón
document.querySelectorAll('a[href="#proceso"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setTimeout(() => {
      const firstInput = document.getElementById('nombreCliente');
      if (firstInput) {
        firstInput.focus({ preventScroll: true });
      }
    }, 350);
  });
});