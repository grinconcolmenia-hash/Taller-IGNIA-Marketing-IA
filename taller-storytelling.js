/* Taller Storytelling y creatividad con IA — datos e interacción.
   Para conectar el juego: pega aquí su link y el QR se dibuja solo. */
var JUEGO_URL = 'https://taller-ignia-marketing.vercel.app/?sala=IGNIA';

(function () {
  var A = 'assets/taller/';
  var NEGOCIOS = {
    mango: {
      nombre: 'Mango Bank', pj: 'Don Eliécer · el lechero', px: 'px-mango', corto: 'La neobanca que desafía a los bancos de siempre', img: 'neg-mango',
      icp: 'Lecheros con su propia planta, a quienes les niegan el crédito', icpCorto: 'Lecheros con planta propia',
      nota: 'Marca ficticia creada para el taller',
      horas: ['3:00 a. m.', '9:00 a. m.', '2:00 p. m.', '5:00 p. m.'],
      msgs: [
        { t: 'El banco que cree en ti.', v: 'Al campo no le falta trabajo, le falta quien le crea.', img: 'm-a', per: 'Don Eliécer, lechero', conf: 'Solo él ve su planta', det: 'El dibujo a lápiz', cam: 'De un boceto a una planta real',
          horas: ['5:30 a. m.', '5:31 a. m.', '9:00 a. m.', '6:00 p. m.'],
          b: ['Sostiene el dibujo de su planta frente al potrero vacío', 'Solo él la ve', 'Una luz naranja le ilumina la cara', 'Baja el papel y la planta es real'] },
        { t: 'El que madruga a ordeñar merece un sí.', v: 'Madruga tanto que despierta al gallo.', img: 'm-b', per: 'Don Eliécer, lechero', conf: 'Son las 3 a. m. y todo duerme', det: 'El gallo', cam: 'Del silencio a un grito',
          horas: ['3:00 a. m.', '3:01 a. m.', '3:02 a. m.', '3:03 a. m.'],
          b: ['Entra en puntas de pies: el gallo duerme', 'Ordeña solo, en silencio', 'Una luz naranja le ilumina la cara', 'Grita ¡SÍ! y el gallo se cae del palo'] },
        { t: 'El campo no pide favores. Pide socios.', v: 'Un socio se sienta en el banquito de al lado.', img: 'm-c', per: 'Don Eliécer, lechero', conf: 'El otro nunca ha pisado un potrero', det: 'El segundo banquito', cam: 'De trabajar solo a tener un socio',
          horas: ['7:00 a. m.', '7:01 a. m.', '7:02 a. m.', '7:03 a. m.'],
          b: ['Ordeña solo, como siempre', 'Llega alguien de Mango con tenis blancos', 'Le pone un banquito: “Siéntese, socio”', 'Chorro en la cara, risa y apretón de manos'] }
      ]
    },
    helado: {
      nombre: '72 Heladería', pj: 'Marcela y su papá', px: 'px-helado', corto: 'Bogotana, antigua, de toda la vida', img: 'neg-helado',
      icp: 'Adultos que quieren recordar los sabores de su niñez', icpCorto: 'Adultos que extrañan su niñez', nota: 'Marca ficticia creada para el taller',
      horas: ['10:00 a. m.', '2:00 p. m.', '4:00 p. m.', '4:05 p. m.'],
      msgs: [
        { t: 'Los domingos de antes todavía existen.', v: 'Antes él la traía. Ahora ella lo trae.', img: 'h-a', per: 'Marcela y su papá de 80', conf: 'El tiempo pasó para los dos', det: 'La servilleta', cam: 'De ser invitada a invitar',
          horas: ['11:00 a. m.', '11:04 a. m.', '11:05 a. m.', '11:06 a. m.'],
          b: ['Marcela entra de la mano con su papá', 'Él busca la billetera. “Hoy invito yo”', 'Ella estira la mano para limpiarle el bigote', 'Es su papá, joven, limpiándonos a nosotros'] },
        { t: 'La ciudad cambió. El sabor no.', v: 'El GPS no conoce tu infancia.', img: 'h-b', per: 'Marcela, perdida en su barrio', conf: 'Ya no reconoce nada', det: 'La baldosa', cam: 'De perdida a en casa',
          horas: ['3:00 p. m.', '3:01 p. m.', '3:02 p. m.', '3:03 p. m.'],
          b: ['El GPS: “Ha llegado a su destino”', 'Solo hay torres. “No. Esto no es”', 'Mira el piso: la baldosa de siempre', 'Prueba. “Esto sí es”'] },
        { t: 'Hay sabores que te estaban esperando.', v: 'Una probada, y el mundo vuelve a ser grande.', img: 'h-c', per: 'Marcela, de afán', conf: 'El afán no le deja sentir nada', det: 'Los tacones en el aire', cam: 'De automática a niña',
          horas: ['12:57 p. m.', '12:58 p. m.', '12:59 p. m.', '1:00 p. m.'],
          b: ['Marcela, en una llamada eterna', 'Le ponen un cono y lo prueba sin mirar', 'El mundo es gigante: sus pies no tocan el piso', '“Deme cinco minuticos”'] }
      ]
    },
    sky: {
      nombre: 'Sky-travel', pj: 'Ben · el viajero', px: 'px-sky', corto: 'Viajes al Amazonas para extranjeros', img: 'neg-sky',
      icp: 'Extranjeros que buscan aventura en el Amazonas', icpCorto: 'Extranjeros que buscan aventura', nota: '',
      horas: ['6:00 a. m.', '11:00 a. m.', '4:00 p. m.', '8:00 p. m.'],
      msgs: [
        { t: 'Sal del feed. Entra a la selva.', v: 'El mismo gesto que pasa videos abre la selva.', img: 's-a', per: 'Ben, pegado a la pantalla', conf: 'Vive viendo vidas ajenas', det: 'La mano que desliza', cam: 'De mirar a vivir',
          horas: ['10:00 a. m.', '1:00 p. m.', '11:00 p. m.', '5:30 a. m.'],
          b: ['Scrollea en la oficina, el almuerzo, la casa, la cama', 'Ve aventuras ajenas y no vive ninguna', 'El último swipe aparta una hoja gigante', '“Did you get that on video?” “…Get what?”'] },
        { t: 'Atrévete a no saber qué sigue.', v: 'Un hombre que le pide la agenda a la selva.', img: 's-b', per: 'Ben, el de la agenda', conf: 'Le aterra no saber qué sigue', det: 'La agenda', cam: 'De nerd a suelto',
          horas: ['10:00 a. m.', '10:01 a. m.', '10:02 a. m.', '10:03 a. m.'],
          b: ['“What’s next?” “No idea”', 'El delfín golpea la canoa', 'La agenda vuela como confeti', 'Bajo el aguacero: “WHAT’S NEXT?!”'] },
        { t: 'Ten una historia que contar.', v: 'El almuerzo más aburrido del mundo, y entra Ben.', img: 's-c', per: 'Ben, el de la oficina', conf: 'Todos lo miran raro', det: 'La ropa desgarrada', cam: 'De uno más a la historia del almuerzo',
          horas: ['12:30 p. m.', '12:31 p. m.', '12:32 p. m.', '12:33 p. m.'],
          b: ['“How was your weekend?” “Laundry.” “Same”', 'Patada en la puerta: entra Ben y todos se congelan', 'Ropa desgarrada, barro y una rana en el hombro', '“How long is lunch?”'] }
      ]
    }
  };
  var TIEMPOS = [
    { t: 'En orden', d: 'Pasa como pasó.', o: [0, 1, 2, 3] },
    { t: 'Empieza por el final', d: 'Primero la sorpresa. Después, por qué.', o: [3, 0, 1, 2] },
    { t: 'Todo en un solo día', d: 'El reloj aprieta la historia.', o: [0, 1, 2, 3], reloj: true }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var K = 'ignia-comanda', C = {};
  try { C = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
  var qNeg = new URLSearchParams(location.search).get('neg'); if (qNeg && NEGOCIOS[qNeg]) C.neg = qNeg; /* ?neg=helado para revisar una versión */
  function guardar() { try { localStorage.setItem(K, JSON.stringify(C)); } catch (e) {} pintar(); }
  var neg = function () { return NEGOCIOS[C.neg]; };
  var msg = function () { return neg() && neg().msgs[C.msg]; };
  var img = function (n) { return 'url("' + A + n + '.jpg")'; };

  /* ── pintar lo que depende de los votos ── */
  function pintar() {
    var n = neg(), m = msg(), t = TIEMPOS[C.tiempo];
    $('#negs').innerHTML = Object.keys(NEGOCIOS).map(function (k) {
      var x = NEGOCIOS[k];
      return '<button class="neg' + (C.neg === k ? ' on' : C.neg ? ' off' : '') + '" data-neg="' + k + '"><span class="ph" style=\'background-image:url("' + A + x.px + '.png")\'></span><span class="sh"></span>' +
        '<span class="sello">Pedido</span><span class="tx"><span class="pj">' + x.pj + '</span>' + (k === 'mango' ? '<img class="lg" src="' + A + 'mango-bank-logo-sobre-oscuro.svg" alt="Mango Bank">' : '<b>' + x.nombre + '</b>') +
        '<span class="info"><span><small>A qué se dedica</small>' + x.corto + '</span><span><small>A quién le vende</small>' + x.icp + '</span>' + (x.nota ? '<u>' + x.nota + '</u>' : '') + '</span></span></button>';
    }).join('');

    pintarFlujo();
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-neg],[data-msg],[data-giratiempo],[data-capa],[data-check]') : null;
    if (!b) return;
    if (b.dataset.neg) { if (C.neg !== b.dataset.neg) C = { neg: b.dataset.neg, tiempo: C.tiempo }; guardar(); }
    else if (b.dataset.msg && neg()) { C.msg = +b.dataset.msg; guardar(); }
    else if (b.dataset.giratiempo) { C.tiempo = C.tiempo == null ? 0 : (C.tiempo + 1) % 3; guardar(); }
    else if (b.dataset.capa) { b.classList.toggle('on'); $('#tl').classList.toggle(b.dataset.capa); }
    else if (b.dataset.check) { b.classList.toggle('on'); }
  });

  /* ── avance por pasos: la flecha revela antes de cambiar de slide ── */
  function activa() { return $('deck-stage > section[data-deck-active]'); }
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var ade = e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ', atr = e.key === 'ArrowLeft' || e.key === 'PageUp';
    if (!ade && !atr) return;
    var s = activa(); if (!s) return;
    var hecho = false;
    if (s.hasAttribute('data-giro')) {
      if (ade && !s.classList.contains('giro')) { s.classList.add('giro'); hecho = true; }
      else if (atr && s.classList.contains('giro')) { s.classList.remove('giro'); hecho = true; }
    } else if (s.id === 'f1' && ade && !girado) { girar(); hecho = true; }
    if (hecho) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  $$('section[data-giro]').forEach(function (s) { s.addEventListener('click', function () { s.classList.add('giro'); }); });

  /* ── QR ── */
  if (JUEGO_URL && window.qrcode) {
    var q = qrcode(0, 'M'); q.addData(JUEGO_URL); q.make();
    $('#qr').innerHTML = q.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    $('#qrUrl').textContent = JUEGO_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('#s5').classList.add('listo');
  }

  /* ── enchufe en vivo: foto de los chefs ── */
  var fotoLista = false;
  function ponerFoto(src) {
    var i = new Image();
    i.onload = function () { $('#fotoCh').src = src; $('#s7').classList.add('foto'); fotoLista = true; };
    i.src = src;
  }
  function existe(u, tipo) { return fetch(u, { method: 'HEAD', cache: 'no-store' }).then(function (r) { return r.ok && (r.headers.get('content-type') || '').indexOf(tipo) === 0; }).catch(function () { return false; }); }
  function mirar() {
    if (location.protocol === 'file:' || fotoLista) return;
    ['chefs.jpg', 'chefs.png'].forEach(function (f) { existe('assets/vivo/' + f, 'image').then(function (si) { if (si && !fotoLista) ponerFoto('assets/vivo/' + f + '?' + Date.now()); }); });
  }
  mirar(); setInterval(mirar, 4000);
  $('#fFoto').addEventListener('change', function () { if (this.files[0]) ponerFoto(URL.createObjectURL(this.files[0])); });

  /* ── flujo por comercial (slides 13–26): todo sale del negocio elegido en el paso 1 ── */
  var FLUJO = {
    mango: {
      idea: 'Un boceto a lápiz que se vuelve real.',
      beats: [['e1', 'Don Eliécer sostiene el dibujo de su planta sobre el potrero vacío'], ['e3', 'Le llega al celular: «Crédito aprobado»'], ['e4', 'Sonríe despacio'], ['e5', 'Baja el papel: la planta es real']],
      comunica: 'El dibujo es el sueño que solo él veía. Mango Bank lo vuelve real: un banco que cree en lo que tú ves.',
      desc: 'Un campesino boyacense de 58 años, bajito y fornido. Piel cobriza con las mejillas quemadas por el viento, ojos pequeños, bigote gris y una sonrisa cálida de verdad. Ruana gruesa de lana cruda, sombrero de cuero negro, pantalón negro y botas de caucho con barro. Feliz, de pocas palabras. Hoja de personaje: cuerpo entero y primer plano, fondo gris.',
      gen: ['p1'],
      intentos: [['x1', 'Todo de negro'], ['x2n', 'Otra cara, ruana café']],
      ropa: ['r1', 'r2', 'p1'],  /* r2: foto real de la ruana que Gabriel usó de referencia */
      clips: ['La ilusión', 'El papel arriba', 'Crédito aprobado', 'La sonrisa', 'La planta real'],
      prota: [['p1', 'Don Eliécer · el lechero']],
      lugares: [['l1', 'El potrero vacío', 'Mismo lugar'], ['l2', 'El potrero con la planta', 'para que calcen']],
      objetos: [['o1', 'El dibujo a lápiz'], ['o2', 'El celular'], ['o3', 'Crédito aprobado']],
      formula: ['p1', 'o1', 'l1', 'e1'],
      escenas: [['e1', 'La ilusión'], ['e2', 'El papel arriba'], ['e3', 'Crédito aprobado'], ['e4', 'La sonrisa'], ['e5', 'La planta real']],
      voces: [['v1', 'Voz de cierre', '«Carlos», narrador colombiano']],
      efectos: { fuente: 'Freesound', nota: 'CC0: uso libre, sin crédito', lista: [['f1', 'La vaca', 'madrugada en el campo'], ['f2', 'La notificación', 'el crédito que llega'], ['f3', 'El papel', 'sube y baja el dibujo']] },
      suno: { nombre: 'Rumba carranguera', estilo: 'Instrumental Colombian rumba carranguera from the Boyaca highlands… 100 BPM. Bright acoustic tiple strumming and playful requinto guitar lead… Starts intimate with one single tiple, builds fast, explodes into a happy foot-stomping drop.', letra: '[Intro: solo tiple, soft, hopeful]\n[Build: guacharaca, claps, rising requinto]\n[Drop: full band, joyful]\n[Outro: one tight final chord]' },
      fin: 'El banco que cree en ti. · Mango Bank, créditos al sector agrario.'
    },
    helado: {
      idea: 'Antes él la traía. Ahora ella lo trae.',
      beats: [['e1', 'Marcela lleva a su papá a la heladería de siempre'], ['e3', 'Don Álvaro: «¿Lo de siempre?»'], ['e4', 'Él saca la billetera; ella lo frena: «Hoy invito yo»'], ['e5', 'Le limpia el helado del bigote…'], ['e6', '…como él le limpiaba la nariz cuando ella tenía 7']],
      comunica: 'El mismo gesto, con los puestos cambiados: pasó el tiempo, pero el lugar y el sabor siguen ahí. Los domingos de antes todavía existen.',
      desc: 'Marcela, unos 27 años, abrigo beige y capul. Su papá a los 70 y a los 45. Don Álvaro, el heladero de siempre: corbatín y delantal blanco. Y Marcela de 7 años. El hilo entre las dos épocas: el abrigo beige y el capul. Hojas de personaje: cuerpo entero y primer plano, fondo blanco.',
      gen: ['p1', 'p2', 'p3'],
      intentos: [['x1', 'Marcela · primera'], ['x2', 'Marcela · segunda'], ['x3', 'Don Álvaro de chef'], ['x4', 'El papá']],
      clips: ['La calle', 'La campanita', '¿Lo de siempre?', 'Hoy invito yo', 'El bigote', 'El pasado'],
      prota: [['p1', 'Marcela'], ['p2', 'Don Álvaro'], ['p3', 'El papá hoy'], ['p4', 'El papá joven'], ['p5', 'Marcela de 7']],
      lugares: [['l1', 'La fachada', 'Afuera'], ['l2', 'La heladería', 'Adentro']],
      objetos: [['o1', 'La campanita'], ['o2', 'La billetera'], ['o3', 'La servilleta'], ['o4', 'La foto del muro'], ['o5', 'Los helados']],
      formula: ['p1', 'o5', 'l2', 'e5'],
      escenas: [['e1', 'Llegan de la mano'], ['e2', 'La campanita'], ['e3', '¿Lo de siempre?'], ['e4', 'Hoy invito yo'], ['e5', 'El bigote'], ['e6', 'El pasado']],
      voces: [['v1', 'Don Álvaro', '«¿Lo de siempre?»'], ['v2', 'Marcela', '«Hoy invito yo»'], ['v3', 'El cierre', '«Todavía te esperamos»']],
      efectos: { fuente: 'Freesound y Epidemic', nota: 'Freesound CC0 · Epidemic desde Higgsfield', lista: [['f1', 'La campanita', 'Freesound'], ['f2', 'El proyector', 'Freesound'], ['f3', 'La risa de la niña', 'Epidemic Sound']] },
      suno: { nombre: 'Mañana de Domingo', estilo: 'Instrumental nostalgic Colombian Andean ballad, 80 BPM. Intimate felt piano and one fingerpicked tiple, very simple melody, like a childhood memory… Tender, Sunday morning, father and daughter, bittersweet then happy, never sad.', letra: '[Intro: piano y tiple, como un recuerdo]\n[Verse: melodía simple]\n[Strings open like sunlight]\n[Outro: acorde final que suena]' },
      fin: 'Los domingos de antes todavía existen. · 72 Heladería. Todavía te esperamos.'
    },
    sky: {
      idea: 'El mismo gesto que pasa videos es el que abre la selva.',
      beats: [['e1', 'Ben scrollea en la oficina…'], ['e2', '…y en la cama. Swipe, swipe, swipe'], ['e3', 'El último swipe aparta una hoja gigante'], ['e5', 'Un delfín rosado salta y lo empapa'], ['e6', '—Did you get that on video? —…Get what?']],
      comunica: 'Ben deja de ver la vida en una pantalla y la vive. Está tan metido en la selva que ni se acuerda del celular.',
      desc: 'Ben, 30 años, extranjero: pelirrojo, rizado y pecoso. Dos versiones: nerd (seco, abotonado, gafas redondas, pelo aplastado) y suelto (mojado, sin gafas, camisa abierta, bronceado). Nely, 45, guía local del Amazonas, tranquila y graciosa. Hojas de personaje: cuerpo entero y primer plano, fondo blanco.',
      gen: ['p1', 'p2', 'p3'],
      intentos: [['x1', 'El nerd que no va'], ['x2', 'Suelto · versión 1'], ['x3', 'Suelto · versión 2']],
      clips: ['La oficina', 'La cama', 'La hoja', 'El Amazonas', 'El delfín', '…Get what?'],
      prota: [['p1', 'Ben · nerd'], ['p2', 'Ben · suelto'], ['p3', 'Nely · la guía']],
      lugares: [['l1', 'La oficina', 'El feed'], ['l2', 'El Amazonas', 'La selva'], ['l3', 'La canoa', 'El río']],
      objetos: [['o1', 'La hoja gigante'], ['o2', 'El celular'], ['o3', 'El remo'], ['o4', 'El delfín rosado'], ['o5', 'La guacamaya']],
      formula: ['p2', 'o4', 'l3', 'e5'],
      escenas: [['e1', 'La oficina'], ['e2', 'La cama'], ['e3', 'La hoja'], ['e4', 'El Amazonas'], ['e5', 'El delfín'], ['e6', '…Get what?']],
      voces: [['v1', 'Ben', '«…Get what?»'], ['v2', 'Ben', '«Get off your feed»'], ['v3', 'Nely', '«Sky-travel. Your Amazon adventure»']],
      efectos: { fuente: 'Freesound y YouTube', nota: 'Freesound CC0 · YouTube CC BY (piden crédito)', lista: [['f1', 'El chapuzón', 'Freesound'], ['f2', 'La selva', 'Freesound'], ['f3', 'El mosquito', 'Freesound'], ['f4', 'El noticiero', 'YouTube CC BY']] },
      suno: { nombre: 'Aventura en el Amazonas', estilo: 'Instrumental cinematic jungle adventure theme, 96 BPM. Deep hand drums and log drums, marimba ostinato, wooden flutes and pan pipes… then heroic French horns and soaring strings with one big unforgettable adventure melody.', letra: '[Intro: marimba and shaker groove]\n[Explosion: drums, horns and strings]\n[Theme: heroic adventure melody]\n[Tension: playful, mischievous]' },
      fin: 'Get off your feed. Get into the jungle. · Sky-travel. Your Amazon adventure.'
    }
  };
  var girado = false, flujoDe = '';
  function pintarFlujo() {
    var k = C.neg || 'mango', n = NEGOCIOS[k], d = FLUJO[k], P = 'assets/flujo/' + k + '/';
    var im = function (x) { return P + x + '.webp'; };
    var put = function (id, h) { var e = document.getElementById(id); if (e) e.innerHTML = h; };
    if (flujoDe === k) return; flujoDe = k;
    put('fDecidimos', 'Decidimos vender <b>' + n.nombre + '</b> a <b>' + n.icpCorto.charAt(0).toLowerCase() + n.icpCorto.slice(1) + '</b>.');
    put('rueda', n.msgs.map(function (m) { return '<div class="fr">' + m.t + '</div>'; }).join(''));
    girado = false; $('#f1').classList.remove('cae', 'girando'); $$('#rueda .fr').forEach(function (e) { e.classList.remove('c'); });
    /* una sola línea: si una frase no cabe, se achican las tres por igual */
    ajustarCarril();
    put('fIdea', d.idea);
    put('fBeats', d.beats.map(function (b, i) { return '<div><img src="' + im(b[0]) + '" alt=""><p><i>' + (i + 1) + '</i>' + b[1] + '</p></div>'; }).join(''));
    put('fComunica', d.comunica);
    put('fDesc', d.desc);
    put('fGen', d.gen.map(function (x) { return '<img src="' + im(x) + '" alt="">'; }).join(''));
    put('fIntentos', '<div class="malas">' + d.intentos.map(function (x, i) { return '<div class="it"><img src="' + im(x[0]) + '" alt=""><div class="x">✕</div><b>Intento ' + (i + 1) + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="flecha">→</div><div class="it ok"><img src="' + im(d.prota[0][0]) + '" alt=""><b>¡Este es!</b></div>');
    var fr = document.getElementById('f5b');
    if (d.ropa) { fr.removeAttribute('data-deck-skip'); put('fRopa', '<div class="pz"><img src="' + im(d.ropa[0]) + '"><b>Me gustó, pero la ropa no</b></div><div class="op2">+</div><div class="pz ref"><img src="' + im(d.ropa[1]) + '"><b>Foto real de referencia</b></div><div class="op2">=</div><div class="pz ok"><img src="' + im(d.ropa[2]) + '"><b>¡Este es!</b></div>'); }
    else fr.setAttribute('data-deck-skip', '');
    put('fSueltas', d.clips.map(function (t, i) { return '<div><video src="' + P + 'c' + (i + 1) + '.mp4" muted loop playsinline data-auto></video><span>' + (i + 1) + ' · ' + t + '</span></div>'; }).join(''));
    Object.keys(NEGOCIOS).filter(function (x) { return x !== k; }).forEach(function (x, i) {
      var v = document.getElementById('fOtro' + (i + 1)); v.src = 'assets/flujo/videos/' + x + '-3.mp4#t=1';
      put('fOtroTx' + (i + 1), 'Si la sala hubiera escogido <b>' + NEGOCIOS[x].nombre + '</b>: “' + NEGOCIOS[x].msgs[0].t + '”');
      v.closest('section').classList.remove('sonando');
    });
    $('#fProta').className = 'prota n' + d.prota.length; put('fProta', d.prota.map(function (x) { return '<div><img src="' + im(x[0]) + '" alt=""><span>' + x[1] + '</span></div>'; }).join(''));
    put('fLugares', d.lugares.map(function (x) { return '<div><img src="' + im(x[0]) + '" alt=""><small>' + x[2] + '</small><span>' + x[1] + '</span></div>'; }).join(''));
    put('fObjetos', d.objetos.map(function (x) { return '<div><img src="' + im(x[0]) + '" alt=""><span>' + x[1] + '</span></div>'; }).join(''));
    var f = d.formula;
    put('fFormula', '<figure><img src="' + im(f[0]) + '"><figcaption>Personaje</figcaption></figure><b>+</b><figure><img src="' + im(f[1]) + '"><figcaption>Objeto</figcaption></figure><b>+</b><figure><img src="' + im(f[2]) + '"><figcaption>Escenario</figcaption></figure><b>=</b><figure><img class="res" src="' + im(f[3]) + '"><figcaption>Escena</figcaption></figure>');
    put('fEscenas', d.escenas.map(function (x, i) { return '<div><img src="' + im(x[0]) + '" alt=""><span><i>' + (i + 1) + '</i>' + x[1] + '</span></div>'; }).join(''));
    $('#fV1').src = 'assets/flujo/videos/' + k + '-1.mp4'; $('#fV2').src = 'assets/flujo/videos/' + k + '-2.mp4'; $('#fV3').src = 'assets/flujo/videos/' + k + '-3.mp4';
    $('#f14').classList.remove('sonando');
    put('fFuentes',
      '<div><h3>ElevenLabs</h3><div class="q">Las voces</div><p>Le describimos quién habla y cómo, y le damos el texto con sus emociones. Nos devuelve la voz lista.</p><ul>' + d.voces.map(function (v) { return '<li>' + v[1] + '<small>' + v[2] + '</small></li>'; }).join('') + '</ul></div>' +
      '<div><h3>Efectos</h3><div class="q">' + d.efectos.fuente + '</div><p>Los sonidos sueltos: los buscamos, los cortamos y los ponemos en su segundo. ' + d.efectos.nota + '.</p><ul>' + d.efectos.lista.map(function (v) { return '<li>' + v[1] + '<small>' + v[2] + '</small></li>'; }).join('') + '</ul></div>' +
      '<div><h3>Suno</h3><div class="q">La canción: le damos estilo y letra</div><pre><small>ESTILO</small>' + d.suno.estilo + '</pre><pre><small>LETRA</small>' + d.suno.letra + '</pre></div>');
    var pista = function (id, t, s, cls) { return '<button class="pista ' + (cls || '') + '" data-audio="' + P + id + '.mp3"><i></i><span>' + t + '<small>' + s + '</small></span></button>'; };
    put('fTablero',
      '<div><h3>La canción<small>Suno · «' + d.suno.nombre + '»</small></h3>' + pista('s1', d.suno.nombre, 'Suno', 'cancion') + '</div>' +
      '<div><h3>Las voces<small>ElevenLabs</small></h3>' + d.voces.map(function (v) { return pista(v[0], v[1], v[2]); }).join('') + '</div>' +
      '<div><h3>Los efectos<small>' + d.efectos.fuente + '</small></h3>' + d.efectos.lista.map(function (v) { return pista(v[0], v[1], v[2]); }).join('') + '</div>');
    put('fFinMsg', d.fin);
  }
  /* tragamonedas: las tres frases pasan una encima de otra, taca-taca, y frenan en la del video (la 0) */
  function ajustarCarril() {
    var fr = $$('#rueda .fr'), tam = 92, ancho = 1700, cv = document.createElement('canvas').getContext('2d');
    cv.font = '92px Anta';
    fr.forEach(function (e) { var w = cv.measureText(e.textContent.toUpperCase()).width; if (w > ancho) tam = Math.min(tam, Math.floor(92 * ancho / w)); });
    fr.forEach(function (e) { e.style.fontSize = tam + 'px'; });
  }
  if (document.fonts) document.fonts.ready.then(ajustarCarril);
  function ponerCarril(c) {
    $$('#rueda .fr').forEach(function (e, i) { e.classList.toggle('c', i === c); });
    var m = document.querySelector('#f1 .marco'); if (m) m.style.transform = 'translateY(' + (c * 165) + 'px)';
  }
  function girar() {
    if (girado) return; girado = true;
    var f = $('#f1'); f.classList.remove('cae'); f.classList.add('girando');
    var c = 0, pasos = 21, k = 0; /* 21 pasos desde la 0 vuelven a la 0: siempre cae en el mensaje del video */
    (function tic() {
      c = (c + 1) % 3; k++;
      var t = 110 + Math.pow(k / pasos, 2.6) * 620;
      f.style.setProperty('--tic', Math.min(t * 0.9, 500) + 'ms');
      ponerCarril(c);
      if (k >= pasos) { setTimeout(function () { f.classList.remove('girando'); f.classList.add('cae'); }, 450); return; }
      setTimeout(tic, t);
    })();
  }
  $('#girar').addEventListener('click', girar);
  var sonando = new Audio();
  function callar() { sonando.pause(); $$('.pista.on').forEach(function (e) { e.classList.remove('on'); }); }
  sonando.addEventListener('ended', callar);
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.pista'); if (!b) return;
    var era = b.classList.contains('on'); callar(); if (era) return;
    sonando.src = b.dataset.audio; sonando.currentTime = 0; sonando.play(); b.classList.add('on');
  });
  function servir() { var v = $('#fV3'); v.currentTime = 0; v.play(); $('#f14').classList.add('sonando'); }
  $('#fPlay').addEventListener('click', servir);
  $('#fV3').addEventListener('click', function () { if (this.paused) this.play(); else this.pause(); });
  $('#fV3').addEventListener('ended', function () { $('#f14').classList.remove('sonando'); });
  /* la otra mesa: un comercial por slide */
  $$('[data-otro]').forEach(function (bt) {
    var v = document.getElementById('fOtro' + bt.dataset.otro), sec = v.closest('section');
    bt.addEventListener('click', function () { v.currentTime = 0; v.play(); sec.classList.add('sonando'); });
    v.addEventListener('click', function () { if (v.paused) v.play(); else v.pause(); });
    v.addEventListener('ended', function () { sec.classList.remove('sonando'); });
  });
  /* Finandina: tres historias pegadas; al acabar cada una se pausa y pregunta */
  var PARADAS = [
    { t: 15.8, q: 'En irse sola a recorrer el mundo con lo que ahorró' },          /* fin del CDT, en el corte morado */
    { t: 28.25, q: 'En dejar la oficina de la ciudad por una casa en el campo' },  /* fin del hipotecario, antes del carro */
    { t: 999, q: 'En estrenar carro a los 70 y salir a la carretera' }            /* el vehículo: se pregunta al terminar el video completo */
  ], parada = 0;
  var vf = $('#fFin');
  function preguntar() { var p = PARADAS[parada]; if (!p) return; parada++; $('#fRebelTx').textContent = p.q; $('#fRebel').classList.add('on'); }
  function finPlay() { $('#f17').classList.add('sonando'); $('#fRebel').classList.remove('on'); if (!vf.ended) vf.play(); else $('#f17').classList.remove('sonando'); }
  $('#fFinPlay').addEventListener('click', function () { parada = 0; vf.currentTime = 0; finPlay(); });
  $('#fSigue').addEventListener('click', finPlay);
  vf.addEventListener('timeupdate', function () {
    var p = PARADAS[parada]; if (!p || vf.currentTime < p.t) return;
    vf.pause(); preguntar();
  });
  vf.addEventListener('click', function () { if (vf.paused) finPlay(); else vf.pause(); });
  vf.addEventListener('ended', function () { preguntar(); });
  document.addEventListener('slidechange', function () {
    vf.pause(); $('#fRebel').classList.remove('on');
    callar(); $$('.fl video').forEach(function (v) { v.pause(); });
    var s = activa(); if (!s) return;
    $$('video[data-auto]', s).forEach(function (v) { v.currentTime = 0; v.play(); });
  });

  pintar();
})();
