
document.addEventListener('DOMContentLoaded', () => {

  // Comprobar que Fancybox esté disponible antes de utilizarlo
  if (typeof Fancybox !== 'undefined') {

    // Asociar Fancybox a las imágenes que pertenecen a la galería
    // Configurar las herramientas que aparecen al ampliar una imagen
    Fancybox.bind("[data-fancybox='galeria']", {
      Toolbar: {
        display: {
          left: ["infobar"],
          middle: [],
          right: ["slideshow", "fullscreen", "thumbs", "close"],
        },
      },
      Hash: false,
    });
  }

  // Obtener todos los botones de filtros y todas las tarjetas de obras
  const botonesFiltro = document.querySelectorAll('.filter-btn');
  const obras = document.querySelectorAll('.obra-card');

  // Recorrer cada botón para agregarle un evento de clic
  botonesFiltro.forEach(boton => {
    boton.addEventListener('click', () => {

      // Quitar el estado activo de todos los botones
      // También actualizar el atributo que indica que no están seleccionados
      botonesFiltro.forEach(botonFiltro => {
        botonFiltro.classList.remove('active');
        botonFiltro.setAttribute('aria-pressed', 'false');
      });

      // Marcar como activo el botón que acaba de pulsar el usuario
      boton.classList.add('active');
      boton.setAttribute('aria-pressed', 'true');

      // Obtener la categoría indicada en el atributo data-filter del botón
      const valorFiltro = boton.getAttribute("data-filter");

      // Recorrer todas las obras para decidir cuáles deben mostrarse
      obras.forEach(obra => {
        const categoriaObra = obra.getAttribute("data-category");

        // Mostrar todas las obras si el filtro es 'all'
        // De lo contrario, mostrar solamente las que coincidan con la categoría seleccionada
        obra.hidden = valorFiltro !== 'all' && categoriaObra !== valorFiltro;
      });

    });
  });

});

// Obtener los botones y las secciones de la línea de tiempo y la galería
const botonLineaTiempo = document.getElementById("botonLineaTiempo");
const botonGaleria = document.getElementById("botonGaleria");
const vistaLineaTiempo = document.getElementById("vistaLineaTiempo");
const vistaGaleria = document.getElementById("vistaGaleria");

// Al hacer clic en el botón de línea de tiempo, mostrar esa sección y ocultar la galería
botonLineaTiempo.addEventListener("click", () => {
  vistaLineaTiempo.hidden = false;
  vistaGaleria.hidden = true;
});

// Al hacer clic en el botón de galería, mostrar esa sección y ocultar la línea de tiempo
botonGaleria.addEventListener("click", () => {
  vistaLineaTiempo.hidden = true;
  vistaGaleria.hidden = false;
});
