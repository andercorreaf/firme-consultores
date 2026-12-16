/* Firme Consultores — asistente virtual y formularios (sin dependencias). */
(function () {
  'use strict';

  var HORARIO = 'de lunes a viernes de 9:00 a 18:00 y sábados de 9:00 a 13:00';

  var CATEGORIAS = {
    const: { label: 'Constituir mi empresa', area: 'Constitución', prio: 'normal',
      reply: 'Puedo darte orientación general sobre forma societaria, régimen tributario y pasos del trámite. La minuta y la escritura pública requieren abogado y notario: lo coordinamos con aliados colegiados.' },
    lab: { label: 'Trabajadores y planilla', area: 'Laboral', prio: 'normal',
      reply: 'El régimen laboral que te corresponde depende de tus ventas anuales y de tu inscripción en el REMYPE. Para no darte una respuesta equivocada, esto lo revisa una persona del equipo.' },
    prov: { label: 'Contratos con proveedores', area: 'Contratos', prio: 'normal',
      reply: 'Podemos ordenar y revisar tus acuerdos con proveedores. La redacción o modificación de cláusulas la hacemos junto a un abogado aliado.' },
    risk: { label: 'Diagnóstico de riesgos', area: 'Riesgos operativos', prio: 'normal',
      reply: 'Empezamos con el diagnóstico inicial gratuito de 30 minutos para identificar tus principales riesgos. Revisa sus condiciones en la página de inicio.' },
    urg: { label: 'Tengo una inspección o multa', area: 'Atención prioritaria', prio: 'alta',
      reply: 'Un procedimiento en curso necesita atención de una persona. No puedo orientarte sobre tu caso: te derivo con prioridad al equipo.' },
    otro: { label: '', area: 'Consulta general', prio: 'normal',
      reply: 'No pude clasificar tu consulta con seguridad, así que la paso a una persona del equipo para no darte una respuesta equivocada.' }
  };

  // Orden importa: lo urgente se revisa primero.
  var REGLAS = [
    ['urg', /inspecci|multa|sunafil|notificaci|sanci|fiscaliz|demanda/],
    ['lab', /trabajador|trabajo|planilla|remype|vacacion|cts|gratificaci|despido|sueldo|laboral/],
    ['prov', /proveedor|contrato|cl[aá]usula|acuerdo/],
    ['const', /constitu|empresa nueva|\bruc\b|\bsac\b|eirl|sociedad|formaliz|minuta/],
    ['risk', /riesgo|diagn[oó]stico|proceso|inventario/]
  ];

  function clasificar(texto) {
    var t = texto.toLowerCase();
    for (var i = 0; i < REGLAS.length; i++) {
      if (REGLAS[i][1].test(t)) return REGLAS[i][0];
    }
    return 'otro';
  }

  var panel = document.getElementById('asistente-panel');
  var fab = document.getElementById('abrir-chat');
  if (!panel || !fab) return;
  var log = document.getElementById('chat-log');
  var opciones = document.getElementById('chat-opciones');
  var acciones = document.getElementById('chat-acciones');
  var btnHumano = document.getElementById('chat-humano');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var actual = null;
  var saludo = log.innerHTML;

  function burbuja(clase, texto) {
    var d = document.createElement('div');
    d.className = 'burbuja ' + clase;
    d.textContent = texto;
    log.appendChild(d);
    panel.scrollTop = panel.scrollHeight;
    return d;
  }

  function derivar() {
    var cat = CATEGORIAS[actual];
    var d = burbuja('bot', 'Listo. Derivé tu consulta (' + cat.area + ') a una persona del equipo, que te responderá ' + HORARIO + '. Para que te contacte, completa el ');
    var a = document.createElement('a');
    a.href = 'index.html#contacto';
    a.textContent = 'formulario de contacto';
    a.addEventListener('click', function () { cerrar(); });
    d.appendChild(a);
    d.appendChild(document.createTextNode('.'));
    btnHumano.hidden = true;
  }

  function responder(id, textoUsuario) {
    actual = id;
    var cat = CATEGORIAS[id];
    opciones.hidden = true;
    burbuja('user', textoUsuario || cat.label);
    var d = burbuja('bot', '');
    var et = document.createElement('span');
    et.className = 'etiqueta';
    et.textContent = 'Clasificado: ' + cat.area + ' · Prioridad ' + cat.prio;
    d.appendChild(et);
    d.appendChild(document.createElement('br'));
    d.appendChild(document.createTextNode(cat.reply));
    acciones.hidden = false;
    btnHumano.hidden = false;
    if (id === 'urg' || id === 'otro') derivar();
  }

  function abrir() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.setAttribute('aria-label', 'Cerrar asistente virtual');
    fab.querySelector('.ico-abrir').setAttribute('hidden', '');
    fab.querySelector('.ico-cerrar').removeAttribute('hidden');
    var primero = panel.querySelector('.chip:not([hidden])') || input;
    if (primero && !opciones.hidden) primero.focus();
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
  if (abrirSeccion) abrirSeccion.addEventListener('click', abrir);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { cerrar(); fab.focus(); }
  });

  Array.prototype.forEach.call(panel.querySelectorAll('.chip'), function (b) {
    b.addEventListener('click', function () { responder(b.getAttribute('data-cat')); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    input.value = '';
    responder(clasificar(t), t);
  });
  btnHumano.addEventListener('click', derivar);
  document.getElementById('chat-reiniciar').addEventListener('click', function () {
    log.innerHTML = saludo;
    actual = null;
    opciones.hidden = false;
    acciones.hidden = true;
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
