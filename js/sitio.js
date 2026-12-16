/* Firme Consultores — asistente virtual y formularios (sin dependencias). */
(function () {
  'use strict';

  var HORARIO = 'de lunes a viernes de 9:00 a 18:00 y sábados de 9:00 a 13:00';
  var CLAVE = 'firme-derivacion';

  // Temas que puede derivar a una persona (servicio = opción del formulario de contacto).
  var CATEGORIAS = {
    const: { label: 'Constituir mi empresa', area: 'Constitución', prio: 'normal', servicio: 'Constitución de empresa',
      reply: 'Te orientamos sobre forma societaria (EIRL, SAC, SRL), régimen tributario, RUC y pasos del trámite. La minuta y la escritura pública requieren abogado y notario: lo coordinamos con aliados colegiados. Servicio desde S/ 650 con IGV.' },
    lab: { label: 'Trabajadores y planilla', area: 'Laboral', prio: 'normal', servicio: 'Compliance laboral básico',
      reply: 'Los derechos de tus trabajadores dependen del régimen laboral, que se define por tus ventas anuales y tu inscripción en el REMYPE. Como cada caso es distinto, lo revisa una persona del equipo.' },
    prov: { label: 'Contratos con proveedores', area: 'Contratos', prio: 'normal', servicio: 'Contratos con proveedores',
      reply: 'Ordenamos y revisamos tus acuerdos con proveedores (plazos, pagos, penalidades). La redacción o cambio de cláusulas la hacemos junto a un abogado aliado. Desde S/ 350 por contrato con IGV.' },
    risk: { label: 'Diagnóstico de riesgos', area: 'Riesgos operativos', prio: 'normal', servicio: 'Diagnóstico de riesgos operativos',
      reply: 'Identificamos los riesgos de tu operación (caja, inventario, cumplimiento) y te dejamos un plan de acción. Puedes empezar con el diagnóstico inicial gratuito de 30 minutos.' },
    urg: { label: 'Tengo una inspección o multa', area: 'Atención prioritaria', prio: 'alta', servicio: 'Diagnóstico inicial gratuito',
      reply: 'Un procedimiento en curso (inspección, multa, notificación o proceso) necesita que lo vea una persona: no puedo orientarte sobre tu caso. Revisa el plazo que figura en el documento que recibiste.' }
  };

  // Preguntas frecuentes que el asistente responde sin derivar.
  var FAQ = {
    saludo: '¡Hola! Cuéntame tu consulta en pocas palabras o elige uno de estos temas.',
    gracias: 'Con gusto. Si tienes otra consulta, escríbela o elige un tema.',
    gratis: 'El diagnóstico inicial es gratuito: 30 minutos, presencial en Piura o por videollamada, uno por negocio y sin compromiso. No incluye revisión de documentos ni redacción de contratos. Vigente del 2 de enero al 30 de junio de 2027.',
    precio: 'Precios referenciales con IGV: constitución de empresa desde S/ 650, compliance laboral básico S/ 480, contratos con proveedores S/ 350 por contrato y diagnóstico de riesgos S/ 900. Los honorarios de notaría y tasas registrales se pagan aparte.',
    horario: 'Atendemos ' + HORARIO + '. Respondemos los mensajes del formulario en un máximo de 2 días hábiles.',
    ubicacion: 'Estamos en Av. Los Emprendedores 450, oficina 302, Piura. Atendemos presencialmente en Piura y de forma virtual en todo el Perú.',
    abogado: 'Firme no es un estudio de abogados: somos un equipo de Administración y Contabilidad. Cuando tu caso requiere un abogado o notario, trabajamos con aliados colegiados y te decimos siempre quién hace cada parte.'
  };

  // Se evalúan en orden: lo urgente primero.
  var REGLAS = [
    ['urg', /inspecci|multa|sunafil|notificaci|sancion|fiscaliz|demanda|juicio|judicial|denuncia|embargo|coactiv|clausur|cierre de (mi )?local|esquela|requerimiento/],
    ['saludo', /^(hola|buen[oa]s?( dias| tardes| noches)?|saludos|hey|que tal)[\s!.,]*$/],
    ['gracias', /^(muchas )?(gracias|ok|okey|vale|listo|perfecto|entendido)[\s!.,]*$/],
    ['gratis', /gratis|gratuit|sin costo|primera consulta/],
    ['precio', /cuanto (cuesta|cobran|sale|vale|es)|precio|tarifa|costo|honorario|cobran/],
    ['horario', /horario|a que hora|atienden|abren|cierran/],
    ['ubicacion', /donde (estan|quedan|se ubican)|direccion|ubicad|ubicacion|oficina|local de ustedes/],
    ['abogado', /abogad|notari/],
    ['lab', /trabajador|trabajo|planilla|remype|vacacion|\bcts\b|gratificaci|despid|despedi|sueldo|salario|laboral|emplead|personal|contratar|renuncia|liquidaci|horas extra|essalud|boleta de pago/],
    ['prov', /proveedor|contrato|clausula|penalidad|incumpl|orden de compra/],
    ['const', /constitu|(abrir|crear|formar|iniciar|registrar|montar|poner)( mi| una| un)? (empresa|negocio|emprendimiento)|empresa nueva|nueva empresa|\bruc\b|\bsac\b|\beirl\b|\bsrl\b|sociedad|formaliz|minuta|sunarp|persona juridica|regimen tributario|\brus\b|\brer\b/],
    ['risk', /riesgo|diagnostic|inventario|mercaderia|\bcaja\b|\brob(o|ar|aron|an)\b|perdida|merma|control interno|auditor/],
    ['gracias', /gracias|de acuerdo/]
  ];

  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }

  function clasificar(texto) {
    var t = normalizar(texto);
    for (var i = 0; i < REGLAS.length; i++) {
      if (REGLAS[i][1].test(t)) return REGLAS[i][0];
    }
    return 'otro';
  }

  /* Prellenado del formulario de contacto con lo que la persona escribió */
  function prellenar(datos) {
    var consulta = document.getElementById('campo-consulta');
    if (!consulta) return false;
    var servicio = document.getElementById('campo-servicio');
    if (servicio) servicio.value = datos.servicio;
    if (!consulta.value.trim()) consulta.value = datos.texto;
    var prio = document.getElementById('campo-prioridad');
    if (prio) prio.value = datos.prio;
    var origen = document.getElementById('campo-origen');
    if (origen) origen.value = 'asistente virtual: ' + datos.area;
    var destino = document.getElementById('form-contacto') || document.getElementById('contacto');
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var nombre = document.querySelector('#form-contacto input[name="nombre"]');
    if (nombre) setTimeout(function () { nombre.focus({ preventScroll: true }); }, 400);
    return true;
  }

  try {
    var pendiente = sessionStorage.getItem(CLAVE);
    if (pendiente && document.getElementById('campo-consulta')) {
      sessionStorage.removeItem(CLAVE);
      prellenar(JSON.parse(pendiente));
    }
  } catch (err) { /* almacenamiento no disponible: no pasa nada */ }

  var panel = document.getElementById('asistente-panel');
  var fab = document.getElementById('abrir-chat');
  if (!panel || !fab) return;
  var cuerpo = document.getElementById('chat-cuerpo');
  var log = document.getElementById('chat-log');
  var opciones = document.getElementById('chat-opciones');
  var acciones = document.getElementById('chat-acciones');
  var btnHumano = document.getElementById('chat-humano');
  var btnTemas = document.getElementById('chat-reiniciar');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var actual = null;      // último tema derivable
  var ultimoTexto = '';   // lo que escribió la persona

  function bajar() { cuerpo.scrollTop = cuerpo.scrollHeight; }

  function burbuja(clase, texto) {
    var d = document.createElement('div');
    d.className = 'burbuja ' + clase;
    if (texto) d.textContent = texto;
    log.appendChild(d);
    bajar();
    return d;
  }

  function mostrar(temas, botones) {
    opciones.hidden = !temas;
    acciones.hidden = !botones;
    btnHumano.hidden = !botones || !actual;
    bajar();
  }

  function irAlFormulario(cat) {
    var datos = { servicio: cat.servicio, area: cat.area, prio: cat.prio,
      texto: ultimoTexto || ('Tema elegido en el asistente: ' + cat.label + '.') };
    cerrar();
    if (!prellenar(datos)) {
      try { sessionStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (err) {}
      window.location.href = 'index.html#form-contacto';
    }
  }

  function derivar() {
    var cat = CATEGORIAS[actual];
    if (!cat) return;
    var d = burbuja('bot');
    d.appendChild(document.createTextNode(
      'Para que una persona del equipo te atienda, te llevo al formulario de contacto con tu consulta ya escrita' +
      (cat.prio === 'alta' ? ' y marcada como prioritaria' : '') +
      '. Solo completa tu nombre y correo y envíalo: te respondemos en un máximo de 2 días hábiles (' + HORARIO + ').'));
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-chat primario';
    b.style.marginTop = '10px';
    b.style.display = 'block';
    b.textContent = 'Ir al formulario';
    b.addEventListener('click', function () { irAlFormulario(cat); });
    d.appendChild(b);
    btnHumano.hidden = true;
    bajar();
  }

  function etiquetada(cat, texto) {
    var d = burbuja('bot');
    var et = document.createElement('span');
    et.className = 'etiqueta';
    et.textContent = 'Clasificado: ' + cat.area + ' · Prioridad ' + cat.prio;
    d.appendChild(et);
    d.appendChild(document.createElement('br'));
    d.appendChild(document.createTextNode(texto));
  }

  function responder(id, textoUsuario) {
    burbuja('user', textoUsuario);
    if (CATEGORIAS[id]) {
      actual = id;
      etiquetada(CATEGORIAS[id], CATEGORIAS[id].reply);
      mostrar(false, true);
      if (id === 'urg') derivar();
      return;
    }
    if (FAQ[id]) {
      burbuja('bot', FAQ[id]);
      actual = null;
      var conTemas = (id === 'saludo' || id === 'gracias');
      mostrar(conTemas, !conTemas);
      if (id === 'abogado') { actual = 'const'; btnHumano.hidden = false; }
      return;
    }
    // No se reconoció el tema: se pide aclarar y se ofrece a una persona.
    actual = null;
    burbuja('bot', 'No estoy seguro de haber entendido. Elige el tema más cercano o escribe tu consulta con otras palabras. Si prefieres, una persona del equipo puede revisarla.');
    mostrar(true, false);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-chat primario';
    b.textContent = 'Hablar con una persona';
    b.addEventListener('click', function () {
      b.remove();
      actual = 'otro';
      CATEGORIAS.otro = { label: 'Consulta general', area: 'Consulta general', prio: 'normal', servicio: 'Diagnóstico inicial gratuito' };
      derivar();
    });
    log.lastChild.appendChild(document.createElement('br'));
    b.style.marginTop = '10px';
    log.lastChild.appendChild(b);
    bajar();
  }

  function abrir() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.setAttribute('aria-label', 'Cerrar asistente virtual');
    fab.querySelector('.ico-abrir').setAttribute('hidden', '');
    fab.querySelector('.ico-cerrar').removeAttribute('hidden');
    bajar();
    // En pantallas táctiles no se enfoca el campo para no abrir el teclado sin pedirlo.
    if (!window.matchMedia('(pointer: coarse)').matches) input.focus();
  }

  function cerrar() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-label', 'Abrir asistente virtual');
    fab.querySelector('.ico-abrir').removeAttribute('hidden');
    fab.querySelector('.ico-cerrar').setAttribute('hidden', '');
  }

  fab.addEventListener('click', function () { panel.hidden ? abrir() : cerrar(); });
  document.getElementById('cerrar-asistente').addEventListener('click', function () { cerrar(); fab.focus(); });
  var abrirSeccion = document.getElementById('abrir-asistente-seccion');
  if (abrirSeccion) abrirSeccion.addEventListener('click', function () { if (panel.hidden) abrir(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { cerrar(); fab.focus(); }
  });

  Array.prototype.forEach.call(panel.querySelectorAll('.chip'), function (b) {
    b.addEventListener('click', function () {
      ultimoTexto = '';
      responder(b.getAttribute('data-cat'), b.textContent);
    });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) { input.focus(); return; }
    input.value = '';
    ultimoTexto = t;
    responder(clasificar(t), t);
  });
  btnHumano.addEventListener('click', derivar);
  btnTemas.addEventListener('click', function () {
    burbuja('bot', '¿Sobre qué tema es tu consulta?');
    mostrar(true, false);
  });

  /* Video: aún en producción */
  var play = document.getElementById('video-play');
  if (play) play.addEventListener('click', function () {
    var est = document.getElementById('video-estado');
    if (est) est.textContent = 'El video se publicará pronto · Video creado con IA';
  });

  /* Fecha del Libro de Reclamaciones */
  var hoy = document.getElementById('fecha-hoy');
  if (hoy) hoy.textContent = new Date().toLocaleDateString('es-PE');

  /* Formularios: aviso mientras no se configure Formspree */
  Array.prototype.forEach.call(document.querySelectorAll('form.form-envio'), function (f) {
    f.addEventListener('submit', function (e) {
      if (f.action.indexOf('TU_CODIGO') === -1) return; // ya configurado: envío normal
      e.preventDefault();
      var aviso = f.querySelector('.aviso-form');
      if (!aviso) {
        aviso = document.createElement('p');
        aviso.className = 'aviso-form';
        aviso.setAttribute('role', 'status');
        aviso.style.background = '#FFF4E5';
        aviso.style.color = '#5A3A00';
        f.appendChild(aviso);
      }
      aviso.textContent = 'Formulario de demostración: los datos no se enviaron. Para activarlo, reemplaza «TU_CODIGO» en el atributo action por tu código de Formspree (ver LEEME.md).';
    });
  });
})();
