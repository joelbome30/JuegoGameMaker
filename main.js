// main.js - inicialización y comportamiento del sitio

// Genera bloques decorativos sin usar document.write
(function populateDecor() {
  const container = document.getElementById('decor-pixels');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'w-16 h-16 bg-primary border-4 border-black';
    el.style.marginLeft = (Math.random() * 80) + '%';
    container.appendChild(el);
  }
})();
