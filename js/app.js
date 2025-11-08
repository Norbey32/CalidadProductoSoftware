// Funcionalidad para mostrar/ocultar la rúbrica
document.getElementById('toggle-rubrica').addEventListener('click', function() {
  const table = document.getElementById('rubrica-table');
  if (table.style.display === 'none') {
    table.style.display = 'table';
  } else {
    table.style.display = 'none';
  }
});

// Opcional: Animación suave al cargar la página
window.addEventListener('load', function() {
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.opacity = '0';
    setTimeout(() => {
      section.style.transition = 'opacity 0.5s';
      section.style.opacity = '1';
    }, index * 200);
  });
});
