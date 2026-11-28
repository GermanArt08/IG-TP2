// Centra el mapa entre Europa y el norte de África y define el nivel de acercamiento.
const mapa = L.map('mapaObras').setView([46.5, 8], 4);

// Agrega el mapa base de OpenStreetMap y muestra el crédito requerido en la esquina.
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

// Cada marcador representa una ciudad; al hacer click, muestra enlaces de sus instituciones.
L.marker([41.9022, 12.4539]).addTo(mapa)
  .bindPopup('<strong>Ciudad del Vaticano</strong><br><a href="https://www.museivaticani.va/content/museivaticani/es/collezioni/musei/cappella-sistina/storia-cappella-sistina.html" target="_blank" rel="noopener noreferrer">Capilla Sixtina</a><br><a href="https://www.basilicasanpietro.va/en/san-pietro/the-pieta-of-saint-peter-s" target="_blank" rel="noopener noreferrer">Piedad de San Pedro</a>');

L.marker([43.77, 11.25]).addTo(mapa)
  .bindPopup('<strong>Florencia</strong><br><a href="https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/" target="_blank" rel="noopener noreferrer">David, Galería de la Academia</a><br><a href="https://bargellomusei.it/en/visit-itineraries/michelangelo-la-pienezza-del-rinascimento/" target="_blank" rel="noopener noreferrer">Bargello y Capillas Mediceas</a><br><a href="https://www.uffizi.it/en/artworks/holy-family-known-as-the-doni-tondo" target="_blank" rel="noopener noreferrer">Tondo Doni, Uffizi</a><br><a href="https://catalogo.beniculturali.it/detail/ArchitecturalOrLandscapeHeritage/0900172651" target="_blank" rel="noopener noreferrer">Biblioteca Medicea Laurenziana</a>');

L.marker([48.8606, 2.3376]).addTo(mapa)
  .bindPopup('<strong>París</strong><br><a href="https://www.louvre.fr/en/explore/visitor-trails/the-louvre-s-masterpieces/imprisoned-in-stone" target="_blank" rel="noopener noreferrer">Esclavos, Museo del Louvre</a>');

L.marker([51.5089, -0.1283]).addTo(mapa)
  .bindPopup('<strong>Londres</strong><br><a href="https://www.nationalgallery.org.uk/paintings/michelangelo-the-manchester-madonna" target="_blank" rel="noopener noreferrer">Virgen de Manchester, The National Gallery</a>');
