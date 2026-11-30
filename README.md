# Sitio web sobre Miguel Ángel Buonarroti

Proyecto académico que presenta la vida, la trayectoria y las obras de Miguel Ángel Buonarroti mediante galerías, líneas del tiempo y un mapa interactivo.

## Datos de la materia

- **Universidad:** Universidad Nacional de las Artes
- **Carrera:** Licenciatura en Artes Multimediales
- **Materia:** Informática General, turno mañana, 2026
- **Trabajo:** Trabajo Práctico 2 — Cátedra Drelichman, Paleo, Nadel y Morales
- **Integrantes:** Santos Matos Osorio y Fernando Germán Zariz Lüchter
- **Artista:** Miguel Ángel Buonarroti (1475–1564)

## Enlaces

- [Sitio publicado en GitHub Pages](https://germanart08.github.io/IG-TP2/)
- [Repositorio en GitHub](https://github.com/GermanArt08/IG-TP2)
- **Documentación completa en PDF:** pendiente de incorporar al repositorio. Cuando esté disponible, agregar aquí el enlace al archivo.

## Descripción del sitio

El sitio está dedicado a Miguel Ángel Buonarroti y presenta sus distintas facetas como escultor, pintor y arquitecto. Los contenidos se agrupan en tres áreas: «Pasado y presente», con su trayectoria y referencias modernas a su obra; «Obras», con páginas de arquitectura, esculturas, pinturas y lugares donde se conservan; y las páginas de contacto y créditos.

## Páginas y contenidos

- **Inicio:** presentación del artista y acceso a los contenidos principales.
- **Trayectoria:** recorrido por momentos de su vida y carrera.
- **Referencias modernas:** ejemplos de la presencia de su legado en la cultura popular, la tecnología, el cine y otros ámbitos.
- **Arquitectura, esculturas y pinturas:** galerías y líneas del tiempo para explorar las obras por disciplina y período.
- **Dónde ver sus obras:** mapa interactivo con marcadores para el Vaticano, Florencia, París y Londres, con enlaces a instituciones y obras.
- **Contacto:** formulario con validaciones y una respuesta generada en la página. No envía mensajes a un servidor.
- **Créditos:** integrantes, datos de la materia y créditos del proyecto.

## Funcionalidades principales

- Galerías con filtros por categorías y ampliación de imágenes con Fancybox.
- Cambio entre vista de galería y línea del tiempo en las secciones de arquitectura, esculturas y pinturas.
- Líneas del tiempo interactivas desarrolladas con HistropediaJS. En dispositivos táctiles se puede abrir una imagen con un toque; en computadoras se abre con doble clic.
- Aviso que recomienda girar el celular para ver las líneas del tiempo en orientación horizontal.
- Mapa de lugares realizado con Leaflet. Sus marcadores muestran ventanas con enlaces a sitios oficiales.
- Formulario de contacto que revisa campos obligatorios, formato de correo, longitudes y otros datos antes de mostrar una respuesta ficticia.
- Navegación compartida para acceder a las páginas desde el menú y el pie de página.

## Tecnologías y servicios

- **HTML5, CSS3 y JavaScript:** estructura, presentación e interacciones del sitio.
- **Bootstrap 5.3.3:** grilla adaptable, navegación desplegable y componentes visuales.
- **HistropediaJS 1.7.0:** creación de las líneas del tiempo.
- **Fancybox 5:** ampliación de las imágenes.
- **Leaflet 1.9.4:** visualización del mapa y sus marcadores.
- **OpenStreetMap:** mosaicos cartográficos del mapa, con atribución visible en la página.
- **Google Fonts:** tipografías Cinzel y Cormorant Garamond.

No se utiliza una API propia ni una API que requiera una clave. El mapa obtiene su capa visual de OpenStreetMap; las demás obras y sus datos están definidos en los archivos del proyecto. Las librerías, Bootstrap y las fuentes se cargan desde servicios externos, por lo que se necesita conexión a internet para que estén disponibles.

## Organización de archivos

```text
IG-TP2/
├── index.html
├── obras/
│   ├── arquitectura/index.html
│   ├── esculturas/index.html
│   ├── pinturas/index.html
│   └── lugares/index.html
├── pasado-y-presente/
│   ├── trayectoria/index.html
│   └── referencias/index.html
├── sitio/
│   ├── contacto/index.html
│   └── creditos/index.html
├── css/
│   └── estilos.css
├── js/
│   ├── contacto.js
│   ├── linea-tiempo-arquitectura.js
│   ├── linea-tiempo-esculturas.js
│   ├── linea-tiempo-pinturas.js
│   ├── mapa-lugares.js
│   └── script.js
└── img/
    ├── arquitectura/
    ├── esculturas/
    ├── pinturas/
    └── referencias/
```

Cada página HTML está en una carpeta temática y usa el nombre `index.html`. La página de inicio es la excepción y permanece en la raíz del repositorio. Los archivos de estilo y JavaScript se comparten desde sus carpetas; las imágenes se separan por temática.

## Cómo ver el sitio localmente

Abrir la carpeta del proyecto en Visual Studio Code y ejecutar `index.html` con Live Server. También puede iniciarse desde GitHub Pages con el enlace publicado. Para cargar Bootstrap, Fancybox, HistropediaJS, Leaflet, las fuentes y los mosaicos del mapa se necesita conexión a internet.

## Uso de Inteligencia Artificial

Durante la investigación, planificación, desarrollo y revisión se utilizó ChatGPT/Codex como herramienta de asistencia. Se consultó para ordenar información y fuentes, explorar formas de presentar los contenidos, proponer y explicar fragmentos de HTML, CSS y JavaScript, y detectar errores.

Entre los aportes consultados estuvieron la integración de HistropediaJS y Fancybox, la interacción de las líneas del tiempo en celulares, la creación del mapa con Leaflet y la organización de la documentación. El grupo revisó las propuestas, las adaptó a la estructura y a los contenidos del proyecto, comprobó sus resultados y decidió qué incorporar. Las decisiones finales y el código utilizado son responsabilidad de los integrantes, que deben poder explicarlos y modificarlos.

> Completar esta declaración si el grupo utilizó otras herramientas de IA en este trabajo, indicando cuáles y para qué etapas.
