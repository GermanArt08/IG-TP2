
document.addEventListener('DOMContentLoaded', function() {

    // Obtener los elementos principales del formulario desde el HTML
    const form = document.getElementById('formContacto');
    const carta = document.getElementById('cartaRespuesta');
    const contador = document.getElementById('contadorMensaje');

    // Definir la cantidad mínima y máxima de caracteres permitidos
    const MAX = 500;
    const MIN = 20;

    // Validar que el nombre no esté vacío y cumpla con los requisitos
    function validarNombre() {
        let nombre = form.elements.nombre.value.trim();
        let error = '';

        if (nombre == '') {
            error = 'Escribí tu nombre.';
        } else if (nombre.length < 2) {
            error = 'El nombre debe tener al menos 2 letras.';
        } else if (nombre.length > 60) {
            error = 'El nombre no puede superar los 60 caracteres.';
        } else if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(nombre)) {
            error = 'Usá solo letras y espacios.';
        }

        // Mostrar el mensaje de error correspondiente y devolver si la validación fue correcta
        document.getElementById('error-nombre').textContent = error;
        return error == '';
    }

    // Validar que el correo tenga un formato válido
    function validarEmail() {
        let email = form.elements.email.value.trim();
        let error = '';

        if (email == '') {
            error = 'Escribí tu correo electrónico.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            error = 'El formato debe ser nombre@dominio.com.';
        }

        document.getElementById('error-email').textContent = error;
        return error == '';
    }

    // Comprobar que el usuario haya seleccionado un motivo para su carta
    function validarMotivo() {
        let motivo = form.elements.motivo.value;
        let error = '';

        if (motivo == '') {
            error = 'Elegí el motivo de tu carta.';
        }

        document.getElementById('error-motivo').textContent = error;
        return error == '';
    }

    // Comprobar que el usuario haya seleccionado su arte favorita
    function validarArte() {
        let arte = form.elements.arte.value;
        let error = '';

        if (arte == '') {
            error = 'Elegí tu arte favorita.';
        }

        document.getElementById('error-arte').textContent = error;
        return error == '';
    }

    // Validar que el mensaje tenga contenido y respete los límites de caracteres
    function validarMensaje() {
        let mensaje = form.elements.mensaje.value.trim();
        let error = '';

        if (mensaje == '') {
            error = 'Escribí tu mensaje.';
        } else if (mensaje.length < MIN) {
            error = 'Contale un poco más: faltan ' + (MIN - mensaje.length) + ' caracteres.';
        } else if (mensaje.length > MAX) {
            error = 'El mensaje supera el máximo de ' + MAX + ' caracteres.';
        }

        document.getElementById('error-mensaje').textContent = error;
        return error == '';
    }

    // Comprobar que el usuario haya marcado la casilla de aceptación
    function validarAcepto() {
        let acepto = form.elements.acepto.checked;
        let error = '';

        if (!acepto) {
            error = 'Tenés que aceptar para poder enviar la carta.';
        }

        document.getElementById('error-acepto').textContent = error;
        return error == '';
    }

    // Actualizar automáticamente el contador cada vez que el usuario escribe
    form.elements.mensaje.addEventListener('input', function() {
        contador.textContent = form.elements.mensaje.value.length + ' / ' + MAX;
    });

    // Generar una carta personalizada según el nombre y las opciones seleccionadas
    function mostrarCarta() {
        let nombre = form.elements.nombre.value.trim();

        let motivo = form.elements.motivo.value;
        let arte = form.elements.arte.value;

        let textoMotivo = '';
        let textoArte = '';

        // Seleccionar el texto de la carta según el motivo elegido
        if (motivo == 'obra') {
            textoMotivo = 'Me preguntás por mis obras. Yo no pongo nada en el mármol: libero la figura que ya está dentro del bloque.';
        } else if (motivo == 'encargo') {
            textoMotivo = 'Hablás de un encargo. Te advierto que trabajo despacio: el sepulcro de Julio II me ocupó cuarenta años y nunca quedó como lo soñé.';
        } else if (motivo == 'museos') {
            textoMotivo = 'Querés ver mis obras. El David espera en la Galería de la Academia, en Florencia, y la Piedad en la basílica de San Pedro, en Roma.';
        } else {
            textoMotivo = 'Tu carta llegó a mi taller y la leí con atención, aunque mis manos están más acostumbradas al cincel que a la pluma.';
        }

        // Seleccionar otro texto según el arte favorito del usuario
        if (arte == 'escultura') {
            textoArte = 'Que prefieras la escultura me alegra: siempre la consideré mi verdadero oficio.';
        } else if (arte == 'pintura') {
            textoArte = 'La pintura me costó cuatro años de andamios en la Capilla Sixtina, y todavía me duele el cuello.';
        } else if (arte == 'arquitectura') {
            textoArte = 'La arquitectura me llegó tarde: tenía más de setenta años cuando asumí las obras de San Pedro.';
        }

        // Obtener el elemento donde se va a construir el contenido de la carta
        let cuerpo = document.getElementById('cartaCuerpo');

        // Vaciar el contenido anterior antes de generar la nueva carta
        cuerpo.innerHTML = '';

        // Construir la carta agregando párrafos HTML con los datos y textos seleccionados
        cuerpo.innerHTML += '<p>Roma, año de gracia 1564</p>';
        cuerpo.innerHTML += '<p>Estimado/a ' + nombre + ':</p>';
        cuerpo.innerHTML += '<p>Recibí tu carta. ' + textoMotivo + '</p>';
        cuerpo.innerHTML += '<p>' + textoArte + '</p>';
        cuerpo.innerHTML += '<p>Que Dios te guarde, y no dejes de mirar con atención.</p>';
        cuerpo.innerHTML += '<p class="carta-firma">Miguel Ángel Buonarroti</p>';
        cuerpo.innerHTML += '<p class="carta-nota">Respuesta ficticia armada en tu navegador. No se envió ni se guardó ningún dato.</p>';

        // Ocultar el formulario y mostrar la carta generada
        form.hidden = true;
        carta.hidden = false;

        // Llevar el foco al elemento de la carta
        carta.focus();
    }

    // Comprobar todos los campos cuando el usuario intenta enviar el formulario
    form.addEventListener('submit', function(event) {

        // Evitar que el formulario se envíe de la manera tradicional y recargue la página
        event.preventDefault();

        // Suponer inicialmente que todos los campos son válidos
        let valido = true;

        // Ejecutar cada función de validación y marcar el formulario como inválido si alguna falla
        if (!validarNombre()) {
            valido = false;
        }

        if (!validarEmail()) {
            valido = false;
        }

        if (!validarMotivo()) {
            valido = false;
        }

        if (!validarArte()) {
            valido = false;
        }

        if (!validarMensaje()) {
            valido = false;
        }

        if (!validarAcepto()) {
            valido = false;
        }

        // Si todas las validaciones fueron correctas, generar y mostrar la carta
        if (valido) {
            mostrarCarta();
        }
    });

    // Permitir que el usuario vuelva a completar una nueva carta
    document.getElementById('otraCarta').addEventListener('click', function() {

        // Restablecer los campos del formulario a sus valores iniciales
        form.reset();

        // Limpiar los mensajes de error anteriores
        document.getElementById('error-nombre').textContent = '';
        document.getElementById('error-email').textContent = '';
        document.getElementById('error-motivo').textContent = '';
        document.getElementById('error-arte').textContent = '';
        document.getElementById('error-mensaje').textContent = '';
        document.getElementById('error-acepto').textContent = '';

        // Reiniciar el contador de caracteres
        contador.textContent = '0 / ' + MAX;

        // Ocultar la carta y volver a mostrar el formulario
        carta.hidden = true;
        form.hidden = false;

        // Colocar el cursor nuevamente en el campo del nombre
        form.elements.nombre.focus();
    });

});
