// ================================
// Año en footer
// ================================
document.getElementById('year').textContent = new Date().getFullYear();

// ================================
// Referencias
// ================================
const viewer   = document.getElementById('viewer');
const label    = document.getElementById('currentLabel');
const openNew  = document.getElementById('openNew');

// Creamos un overlay de carga (spinner)
const loader = document.createElement('div');
loader.id = "loader";
loader.innerHTML = `
  <div class="d-flex flex-column align-items-center justify-content-center h-100 text-light">
    <div class="spinner-border text-info mb-3" role="status" style="width:3rem;height:3rem;"></div>
    <span class="tiny">Cargando demo...</span>
  </div>
`;
loader.style.position = "absolute";
loader.style.inset = "0";
loader.style.background = "rgba(0,0,0,0.75)";
loader.style.display = "none";
loader.style.borderRadius = "14px";
document.querySelector(".col-lg-7").style.position = "relative";
document.querySelector(".col-lg-7").appendChild(loader);

// ================================
// Función para cargar demos
// ================================
function loadDemo(el){
  const name = el.getAttribute('data-load');
  const url  = el.getAttribute('data-url');

  // Reinicia animación
  viewer.classList.remove('active');

  if(!url || url === '#' || url.startsWith('REPLACE_WITH')) {
    label.textContent = '💡 Publica tu demo y reemplaza REPLACE_WITH_URL_* por la URL de GitHub Pages.';
    viewer.src = 'about:blank';
    openNew.href = '#';
    return;
  }

  // Mostrar loader
  loader.style.display = "flex";

  // Cambiar la demo
  viewer.src = url;
  label.textContent = 'Demo activa: ' + name;
  openNew.href = url;

  // Cuando cargue el iframe, ocultar loader y aplicar animación
  viewer.onload = () => {
    loader.style.display = "none";
    setTimeout(()=> viewer.classList.add('active'), 100);
  };

  // Estado activo en navbar
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  if(el.classList.contains('nav-link')) el.classList.add('active');
}

// ================================
// Listeners para navbar y botones
// ================================
document.querySelectorAll('[data-load]').forEach(el=>{
  el.addEventListener('click', (e)=>{ 
    e.preventDefault(); 
    loadDemo(el); 
  });
});
