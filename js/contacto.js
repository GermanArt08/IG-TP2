document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formContacto');
  const carta = document.getElementById('cartaRespuesta');
  if (!form || !carta) return;

  const MAX = 500, MIN = 20;
  const contador = document.getElementById('contadorMensaje');

  // Cada regla devuelve un texto de error, o '' si el campo es válido.
  const reglas = {
    nombre() {
      const v = form.elements.nombre.value.trim();
      if (!v) return 'Escribí tu nombre.';
      if (v.length < 2) return 'El nombre debe tener al menos 2 letras.';
      if (v.length > 60) return 'El nombre no puede superar los 60 caracteres.';
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(v)) return 'Usá solo letras y espacios.';
      return '';
    },
    email() {
      const v = form.elements.email.value.trim();
      if (!v) return 'Escribí tu correo electrónico.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'El formato debe ser nombre@dominio.com.';
      return '';
    },
    motivo() {
      return form.elements.motivo.value ? '' : 'Elegí el motivo de tu carta.';
    },
    arte() {
      return form.elements.arte.value ? '' : 'Elegí tu arte favorita.';
    },
    mensaje() {
      const v = form.elements.mensaje.value.trim();
      if (!v) return 'Escribí tu mensaje.';
      if (v.length < MIN) return `Contale un poco más: faltan ${MIN - v.length} caracteres.`;
      if (v.length > MAX) return `El mensaje supera el máximo de ${MAX} caracteres.`;
      return '';
    },
    acepto() {
      return form.elements.acepto.checked ? '' : 'Tenés que aceptar para poder enviar la carta.';
    }
  };

  const controles = (nombre) => form.querySelectorAll(`[name="${nombre}"]`);

  function validar(nombre) {
    const msg = reglas[nombre]();
    const el = document.getElementById('error-' + nombre);
    if (el) el.textContent = msg;
    controles(nombre).forEach(c => {
      c.classList.toggle('is-invalid', !!msg);
      if (msg) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
    });
    return !msg;
  }

  const revisados = new Set();

  form.addEventListener('focusout', (e) => {
    const n = e.target.name;
    if (reglas[n]) { revisados.add(n); validar(n); }
  });
  ['input', 'change'].forEach(tipo => form.addEventListener(tipo, (e) => {
    const n = e.target.name;
    if (n === 'mensaje') contador.textContent = `${form.elements.mensaje.value.length} / ${MAX}`;
    if (reglas[n] && revisados.has(n)) validar(n);
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let primerError = null;
    Object.keys(reglas).forEach(n => {
      revisados.add(n);
      if (!validar(n) && !primerError) primerError = controles(n)[0];
    });
    if (primerError) { primerError.focus(); return; }
    mostrarCarta();
  });

  const porMotivo = {
    obra: 'Me preguntás por mis obras. Yo no pongo nada en el mármol: libero la figura que ya está dentro del bloque.',
    encargo: 'Hablás de un encargo. Te advierto que trabajo despacio: el sepulcro de Julio II me ocupó cuarenta años y nunca quedó como lo soñé.',
    museos: 'Querés ver mis obras. El David espera en la Galería de la Academia, en Florencia, y la Piedad en la basílica de San Pedro, en Roma.',
    otro: 'Tu carta llegó a mi taller y la leí con atención, aunque mis manos están más acostumbradas al cincel que a la pluma.'
  };
  const porArte = {
    escultura: 'Que prefieras la escultura me alegra: siempre la consideré mi verdadero oficio.',
    pintura: 'La pintura me costó cuatro años de andamios en la Capilla Sixtina, y todavía me duele el cuello.',
    arquitectura: 'La arquitectura me llegó tarde: tenía más de setenta años cuando asumí las obras de San Pedro.'
  };

  function p(texto, clase) {
    const el = document.createElement('p');
    el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  }

  function mostrarCarta() {
    const nombre = form.elements.nombre.value.trim();
    const cuerpo = document.getElementById('cartaCuerpo');
    cuerpo.replaceChildren(
      p('Roma, año de gracia 1564'),
      p(`Estimado/a ${nombre}:`),
      p(`Recibí tu carta. ${porMotivo[form.elements.motivo.value]}`),
      p(porArte[form.elements.arte.value]),
      p('Que Dios te guarde, y no dejes de mirar con atención.'),
      p('Miguel Ángel Buonarroti', 'carta-firma'),
      p('Respuesta ficticia armada en tu navegador. No se envió ni se guardó ningún dato.', 'carta-nota')
    );
    form.hidden = true;
    carta.hidden = false;
    carta.focus();
  }

  document.getElementById('otraCarta').addEventListener('click', () => {
    form.reset();
    revisados.clear();
    Object.keys(reglas).forEach(n => {
      const el = document.getElementById('error-' + n);
      if (el) el.textContent = '';
      controles(n).forEach(c => { c.classList.remove('is-invalid'); c.removeAttribute('aria-invalid'); });
    });
    contador.textContent = `0 / ${MAX}`;
    carta.hidden = true;
    form.hidden = false;
    form.elements.nombre.focus();
  });
});