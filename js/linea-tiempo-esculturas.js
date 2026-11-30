const contenedor = document.getElementById("lineaTiempoEsculturas");

// Crea la línea del tiempo dentro del contenedor.
const lineaTiempo = new Histropedia.Timeline(contenedor, {
  width: contenedor.clientWidth,// width y height toman las dimensiones actuales del contenedor.
  height: contenedor.clientHeight,
  article: {// article configura cómo se muestran, apilan y separan las tarjetas.
    density: "all",
    autoStacking: {
      active: true,
      rowSpacing: 70,
      range: "all",
      fitToHeight: false,
      topGap: 20
    }
  }
});

const esculturas = [
    {
      id: "nacimiento",
      title: "Nacimiento",
      subtitle: "1475 · Caprese",
      from: { year:1475 },
    },
    {
      id: "angel-arrodillado",
      title: "Ángel arrodillado",
      subtitle: "1494–1495 · Mármol · Bolonia",
      from: { year: 1494 },
      to: { year: 1495 },
      imageUrl: new URL("../../img/esculturas/angel-arrodillado.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "san-proculo",
      title: "San Próculo",
      subtitle: "1494–1495 · Mármol · Bolonia",
      from: { year: 1494 },
      to: { year: 1495 },
      imageUrl: new URL("../../img/esculturas/san-proculo.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "cupido",
      title: "Cupido",
      subtitle: "1494–1496 · Una de sus primeras esculturas",
      from: { year: 1494 },
      to: { year: 1496 },
      imageUrl: new URL("../../img/esculturas/cupido.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "baco",
      title: "Baco",
      subtitle: "1496–1497 · Dios romano del vino",
      from: { year: 1496 },
      to: { year: 1497 },
      imageUrl: new URL("../../img/esculturas/baco.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "piedad-vaticana",
      title: "Piedad del Vaticano",
      subtitle: "1499–1500 · Basílica de San Pedro, Roma",
      from: { year: 1499 },
      to: { year: 1500 },
      imageUrl: new URL("../../img/esculturas/piedad-vaticana.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "david",
      title: "David",
      subtitle: "1501–1504 · Mármol · Florencia",
      from: { year: 1501 },
      to: { year: 1504 },
      imageUrl: new URL("../../img/esculturas/david.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "madonna-brujas",
      title: "Madonna de Brujas",
      subtitle: "1501–1504 · Mármol · Brujas",
      from: { year: 1501 },
      to: { year: 1504 },
      imageUrl: new URL("../../img/esculturas/madonna-brujas.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "tondo-taddei",
      title: "Tondo Taddei",
      subtitle: "1503–1506 · Relieve circular en mármol",
      from: { year: 1503 },
      to: { year: 1506 },
      imageUrl: new URL("../../img/esculturas/tondo-taddei.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "tumba-julio-segundo",
      title: "Proyecto de la tumba de Julio II",
      subtitle: "1505–1545 · Proyecto escultórico de larga duración",
      from: { year: 1505 },
      to: { year: 1545 },
      imageUrl: new URL("../../img/esculturas/tumba-julio-segundo.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "moises",
      title: "Moisés",
      subtitle: "1513–1515 · Diseñado para la tumba de Julio II",
      from: { year: 1513 },
      to: { year: 1515 },
      imageUrl: new URL("../../img/esculturas/moises.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "esclavo",
      title: "Esclavo moribundo",
      subtitle: "1513–1520 · Obra destinada a la tumba de Julio II",
      from: { year: 1513 },
      to: { year: 1520 },
      imageUrl: new URL("../../img/esculturas/esclavo.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "capilla-medici",
      title: "Esculturas de la Capilla Medici",
      subtitle: "1520–1534 · Florencia",
      from: { year: 1520 },
      to: { year: 1534 },
      imageUrl: new URL("../../img/esculturas/capilla-medici.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "piedad-florentina",
      title: "Piedad florentina",
      subtitle: "Hacia 1550 · Obra inacabada",
      from: { year: 1550 },
      imageUrl: new URL("../../img/esculturas/piedad-florentina.jpg", document.baseURI).href,
      cardLayout: "portrait"
    },
    {
      id: "muerte",
      title: "Muerte",
      subtitle: "1564 · Roma",
      from: { year:1564 },
    },
  ];

// .load() entrega a Histropedia la lista de obras y las dibuja en la línea del tiempo.
lineaTiempo.load(esculturas);

// .on() registra una acción para un evento de Histropedia.
// article-dblclick ocurre cuando se hace doble clic sobre una tarjeta.
// En celulares, un toque abre la imagen; en computadora se conserva el doble clic.
const eventoAmpliar = window.matchMedia("(pointer: coarse)").matches
  ? "article-click"
  : "article-dblclick";

lineaTiempo.on(eventoAmpliar, (articulo) => {
const obra = articulo.data;

  if (obra.imageUrl) {
// Abre en Fancybox la imagen
    Fancybox.show(
      [
        {
          src: obra.imageUrl,
          type: "image",
          caption: obra.title + " — " + obra.subtitle
        }
      ],
      {
// triggerEl indica el elemento de la página al que vuelve el foco al cerrar Fancybox.
        triggerEl: contenedor,
        placeFocusBack: true
      }
    );
  }
});

// Ajusta el zoom y el desplazamiento inicial para mostrar el período elegido.
lineaTiempo.fitDateRange( //Rango de años que aparecen al abrir la página
    { year: 1475 },
    { year: 1564 },
    { padding: 40 }
  );

// resize se dispara al cambiar el tamaño de la ventana (por ejemplo, al girar el celular).
// setSize() vuelve a ajustar el lienzo al ancho y alto actuales del contenedor.
window.addEventListener("resize", () => {
    lineaTiempo.setSize(
      contenedor.clientWidth,
      contenedor.clientHeight
    );
  });

// Elementos del aviso que recomienda girar el teléfono a posición horizontal.
const aviso = document.getElementById("avisoOrientacion");
const botonCerrarAviso = document.getElementById("cerrarAvisoOrientacion");

// Comprueba el ancho y la orientación y muestra el aviso solo en celulares verticales.
function revisarOrientacion() {
  const celularVertical =
    window.matchMedia("(max-width: 900px)").matches &&
    window.matchMedia("(orientation: portrait)").matches;

  aviso.hidden = !celularVertical;
}

// Al pulsar el botón, oculta el aviso hasta que se vuelva a cambiar la orientación.
botonCerrarAviso.addEventListener("click", () => {
  aviso.hidden = true;
});

window.addEventListener("resize", revisarOrientacion);
// Revisa la orientación cuando se gira el teléfono y también al cambiar el tamaño de ventana.
window.addEventListener("orientationchange", revisarOrientacion);

revisarOrientacion();