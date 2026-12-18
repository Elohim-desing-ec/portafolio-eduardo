/* =========================================================
   PRECIOS — edita aquí para cambiar planes y valores.
   featured: true marca el plan "MÁS ELEGIDO".
   ========================================================= */
const WHATSAPP = '593969897356';

const PRECIOS = [
  {
    id: 'web', code: 'WEB', ask: ['Nombre del negocio', 'A qué se dedica', 'Ciudad'],
    tab: 'Páginas web',
    title: 'Páginas web para tu negocio',
    sub: 'Modernas, rápidas, adaptadas al celular y listas para vender.',
    plans: [
      { about: 'Ideal para emprendimientos que necesitan aparecer en internet y recibir clientes por WhatsApp. Una página clara y rápida que presenta tu negocio, muestra cómo llegar y convierte visitas en mensajes.',
        name: 'Básica', desc: 'Para empezar a tener presencia en internet.', price: '$120', unit: 'pago único',
        items: ['Página de una sola sección (landing)', 'Diseño adaptado a celular', 'Botón directo a WhatsApp', 'Ubicación con Google Maps', 'Enlaces a redes sociales', 'Entrega en 5 días'] },
      { about: 'Pensada para negocios que quieren explicar sus servicios con detalle. Un sitio completo de varias secciones, preparado para aparecer en Google, que transmite confianza desde la primera visita.',
        name: 'Estándar', desc: 'Para negocios que quieren mostrar todo lo que ofrecen.', price: '$250', unit: 'pago único', featured: true,
        items: ['Hasta 5 secciones (inicio, nosotros, servicios, galería, contacto)', 'Formulario de contacto', 'Galería de fotos o catálogo simple', 'SEO básico para aparecer en Google', '1 ronda de cambios incluida', 'Entrega en 10 días'] },
      { about: 'Para marcas que venden productos y quieren administrarlos sin depender de nadie. Catálogo con carrito, pedidos directos a tu WhatsApp y un panel para cambiar precios y fotos cuando quieras.',
        name: 'Avanzada', desc: 'Para vender en línea o mostrar muchos productos.', price: '$450', unit: 'pago único',
        items: ['Todo lo del plan Estándar', 'Catálogo o tienda con carrito', 'El pedido llega directo a tu WhatsApp', 'Panel para agregar y editar productos', 'Estadísticas de visitas (Google Analytics)', '2 rondas de cambios', 'Entrega en 15–20 días'] },
    ],
    custom: { title: '¿Una web especial? Hablemos.', text: 'Reservas, sistemas a medida o funciones especiales: te armo una propuesta.' },
    extrasTitle: 'Servicios adicionales',
    extras: [['Dominio propio (.com) + hosting', 'desde $60 / año'], ['Mantenimiento y actualizaciones', '$15 / mes'], ['Sección o página extra', '$30 c/u']],
    notes: ['Forma de pago: 50% al iniciar y 50% al entregar.', 'Los textos, logo y fotos los entrega el cliente (o se cotizan aparte).', 'Precios en dólares, válidos por 30 días.'],
  },
  {
    id: 'multimedia', code: 'MUL', ask: ['Nombre del negocio', 'Usuario de Instagram o Facebook', 'Ciudad'],
    tab: 'Paquetes multimedia',
    title: 'Paquetes multimedia',
    sub: 'Fotos, diseño y video para que tu emprendimiento destaque en redes.',
    plans: [
      { about: 'Para negocios que quieren publicar con constancia sin dedicarle horas. Cada mes recibes diseños, fotos y textos listos para subir, con una imagen coherente en todas tus redes.',
        name: 'Básico', desc: 'Para mantener tus redes activas.', price: '$60', unit: 'por mes',
        items: ['8 diseños para publicaciones', '1 sesión de fotos (10 fotos editadas)', 'Textos (copys) para cada post', 'Formato para Instagram y Facebook'] },
      { about: 'Para marcas que quieren crecer con video, el formato que más alcance genera hoy. Combina reels, fotos profesionales e historias para mantener a tu audiencia activa toda la semana.',
        name: 'Estándar', desc: 'Para crecer con contenido en video.', price: '$120', unit: 'por mes', featured: true,
        items: ['12 diseños para publicaciones', '2 videos tipo reel editados', '1 sesión de fotos (20 fotos editadas)', '6 historias diseñadas', 'Textos (copys) y hashtags'] },
      { about: 'La gestión visual completa para marcas que toman en serio sus redes. Planificamos el mes, producimos todo el contenido y revisamos los resultados para mejorar cada publicación.',
        name: 'Avanzado', desc: 'Contenido completo para tu marca.', price: '$200', unit: 'por mes',
        items: ['16 diseños para publicaciones', '4 videos tipo reel editados', '2 sesiones de fotos (30 fotos editadas)', '10 historias diseñadas', 'Calendario de publicaciones', 'Reporte mensual de resultados'] },
    ],
    custom: { title: '¿Necesitas algo diferente? Hablemos.', text: 'Elige solo los servicios que necesitas y armamos un plan a tu medida.' },
    extrasTitle: 'Servicios sueltos',
    extras: [['Identidad visual (logo, colores y tipografía)', 'desde $80'], ['Video tipo reel (hasta 60 s)', '$25 c/u'], ['Diseño de menú, flyer o banner', '$15 c/u']],
    notes: ['Los paquetes mensuales se pagan al inicio de cada mes.', 'Sesiones de fotos dentro de Milagro; fuera de la ciudad se suma la movilización.', 'Archivos entregados por Google Drive. Precios en dólares.'],
  },
  {
    id: 'diseno', code: 'DIS', ask: ['Nombre del negocio o marca', 'Para qué son los diseños'],
    tab: 'Diseño gráfico',
    title: 'Diseño gráfico',
    sub: 'Posts, historias, flyers y más para que tu marca se vea profesional.',
    plans: [
      { about: 'Ideal para una promoción, un lanzamiento o una semana puntual. Recibes cinco piezas con la misma línea gráfica, listas para publicar en Instagram y Facebook.',
        name: 'Pack 5', desc: 'Para una semana de contenido.', price: '$20', unit: '5 diseños',
        items: ['5 posts para Instagram y Facebook', '1 ronda de cambios', 'Entrega en 3 días'] },
      { about: 'El punto justo para mantener tus redes activas varias semanas. Diez posts con un estilo uniforme, más historias de regalo para reforzar cada anuncio.',
        name: 'Pack 10', desc: 'Para mantener tus redes activas.', price: '$35', unit: '10 diseños', featured: true,
        items: ['10 posts para Instagram y Facebook', '5 historias de regalo', '2 rondas de cambios', 'Entrega en 5 días'] },
      { about: 'Contenido para todo el mes en una sola entrega. Planificas tus publicaciones con tiempo y mantienes una imagen profesional y constante sin preocuparte por el diseño.',
        name: 'Pack 20', desc: 'Contenido para todo el mes.', price: '$60', unit: '20 diseños',
        items: ['20 posts para Instagram y Facebook', '10 historias de regalo', '2 rondas de cambios', 'Entrega en 7 días'] },
    ],
    custom: { title: '¿Un proyecto de diseño grande? Hablemos.', text: 'Campañas, lanzamientos o branding completo: armamos una propuesta a tu medida.' },
    extrasTitle: 'Diseños sueltos',
    extras: [['Post (imagen)', '$5'], ['Historia', '$3'], ['Carrusel (hasta 5 láminas)', '$12'], ['Flyer o afiche', '$15'], ['Portada para redes', '$10'], ['Invitación digital', '$8'], ['Tarjeta de presentación', '$10'], ['Menú', '$15'], ['Logo', 'desde $40'], ['Identidad visual completa', 'desde $80']],
    notes: ['Los textos, logo y fotos los entrega el cliente.', 'Archivos entregados en alta calidad por Google Drive (PNG/JPG).', 'Para empezar se paga el 50%; el resto al entregar.'],
  },
  {
    id: 'foto', code: 'FOT', ask: ['Tipo de evento', 'Fecha del evento', 'Hora de inicio', 'Lugar y ciudad'],
    tab: 'Cobertura de fotos',
    title: 'Cobertura fotográfica',
    sub: 'Cumpleaños, bautizos, graduaciones, eventos de iglesia y de empresa.',
    plans: [
      { about: 'Para momentos puntuales: una entrega de reconocimientos, el pastel de un cumpleaños o un acto corto. Una hora para capturar lo esencial, con fotos editadas y listas para compartir.',
        name: 'Express', desc: 'Eventos cortos o momentos clave.', price: '$35', unit: 'hasta 1 hora',
        items: ['1 hora de cobertura', '40 fotos editadas', 'Galería digital en Google Drive', 'Entrega en 3 días'] },
      { about: 'La cobertura más pedida para cumpleaños, bautizos y graduaciones. Tres horas para registrar los momentos principales, las fotos grupales y los detalles de la decoración.',
        name: 'Evento', desc: 'La opción ideal para la mayoría de eventos.', price: '$70', unit: 'hasta 3 horas', featured: true,
        items: ['3 horas de cobertura', '100 fotos editadas', 'Fotos grupales y de detalles', 'Galería digital en Google Drive', '5 fotos de adelanto en 24 h', 'Entrega en 5 días'] },
      { about: 'Para eventos largos que merecen quedar registrados de principio a fin. Seis horas de cobertura, un gran volumen de fotos editadas y un reel para compartir en redes.',
        name: 'Completo', desc: 'Todo el evento, de principio a fin.', price: '$120', unit: 'hasta 6 horas',
        items: ['6 horas de cobertura', '200 fotos editadas', 'Video resumen tipo reel (60 s)', 'Galería digital en Google Drive', '10 fotos de adelanto en 24 h', 'Entrega en 7 días'] },
    ],
    extrasTitle: 'Adicionales',
    extras: [['Hora extra de cobertura', '$20 / hora'], ['Combo cobertura foto + video (mismo evento)', '10% de descuento'], ['Sesión de fotos individual o pareja (1 hora, 25 fotos)', '$30'], ['Evento o cobertura especial a la medida', 'A convenir']],
    notes: ['Para reservar la fecha se paga el 50%; el resto el día del evento.', 'Coberturas dentro de Milagro; fuera de la ciudad se suma la movilización.', 'Las fotos se entregan en alta calidad, listas para imprimir o publicar.'],
  },
  {
    id: 'video', code: 'VID', ask: ['Tipo de evento', 'Fecha del evento', 'Hora de inicio', 'Lugar y ciudad'],
    tab: 'Cobertura en video',
    title: 'Cobertura en video',
    sub: 'Revive tu evento: reels, videos resumen y momentos clave en alta calidad.',
    plans: [
      { about: 'Para compartir tu evento en redes de forma rápida y atractiva. Un video vertical, dinámico y con música que resume lo mejor de la celebración.',
        name: 'Reel', desc: 'Lo mejor del evento para redes.', price: '$45', unit: 'hasta 2 horas',
        items: ['2 horas de grabación', '1 reel editado (hasta 60 s)', 'Música y transiciones', 'Formato vertical para redes', 'Entrega en 3 días'] },
      { about: 'Tu evento contado en un video de 3 a 5 minutos, con los discursos y mensajes más importantes. Incluye además un reel corto para publicar en redes.',
        name: 'Evento', desc: 'La historia de tu evento en un video.', price: '$90', unit: 'hasta 3 horas', featured: true,
        items: ['3 horas de grabación', 'Video resumen de 3 a 5 min', '1 reel para redes', 'Audio de discursos o mensajes', 'Entrega en 7 días'] },
      { about: 'Cobertura audiovisual de todo el evento, ideal para celebraciones largas o actos institucionales. Un video resumen extenso, dos reels y mensajes de los invitados.',
        name: 'Completo', desc: 'Todo el evento, de principio a fin.', price: '$160', unit: 'hasta 6 horas',
        items: ['6 horas de grabación', 'Video resumen de 5 a 8 min', '2 reels para redes', 'Mensajes o entrevistas a invitados', 'Entrega en 10 días'] },
    ],
    custom: { title: '¿Un evento grande o especial? Hablemos.', text: 'Congresos, conciertos o empresas: armamos la cobertura a tu medida.' },
    extrasTitle: 'Adicionales',
    extras: [['Hora extra de grabación', '$25 / hora'], ['Reel adicional (hasta 60 s)', '$20 c/u'], ['Combo cobertura foto + video (mismo evento)', '10% de descuento']],
    notes: ['Para reservar la fecha se paga el 50%; el resto el día del evento.', 'Coberturas dentro de Milagro; fuera de la ciudad se suma la movilización.', 'Videos entregados en alta calidad por Google Drive.'],
  },
  {
    id: 'bodas', code: 'BOD', ask: ['Nombres de los novios', 'Fecha de la boda', 'Hora de la ceremonia', 'Iglesia y lugar de la recepción'],
    tab: 'Bodas',
    title: 'Fotografía y video de bodas',
    sub: 'La ceremonia en la iglesia y la recepción, contadas en fotos y video.',
    plans: [
      { about: 'Para parejas que quieren conservar el momento más importante del día. Cubro desde la llegada hasta la salida de la iglesia, con fotos de familia y de pareja al terminar.',
        name: 'Ceremonia en la iglesia', desc: 'Cobertura principal del momento más importante.', price: '$100', unit: 'hasta 2 horas',
        items: ['Llegada, entrada de la novia, ceremonia, votos, anillos y salida', 'Fotos con familiares, padrinos y de pareja al terminar', '100 fotos o más editadas en alta resolución', 'Video resumen de la ceremonia (1 a 3 min) con música'] },
      { about: 'La opción más completa para revivir todo el día: ceremonia y recepción contadas en fotos y video. Una sola cobertura continua, con mejor precio que contratar cada parte por separado.',
        name: 'Boda completa', desc: 'Iglesia + recepción, con un ahorro de $30.', price: '$180', unit: 'iglesia + recepción', featured: true,
        items: ['Todo lo de Ceremonia y Recepción', 'Hasta 6 horas de cobertura en total', '250 fotos o más editadas en alta resolución', 'Video resumen de la ceremonia y de la recepción', 'Ahorras $30 frente a contratar por separado'] },
      { about: 'Para parejas que quieren guardar cada momento de la fiesta. Registro la entrada, el brindis, el primer baile, la torta y los momentos con sus invitados.',
        name: 'Recepción', desc: 'Cobertura de la fiesta.', price: '$110', unit: 'hasta 4 horas',
        items: ['Entrada de los novios, brindis, primer baile y torta', 'Momentos con invitados, decoración y detalles del lugar', '150 fotos o más editadas en alta resolución', 'Video resumen de la recepción (2 a 4 min) con música'] },
    ],
    extrasTitle: 'Adicionales opcionales',
    extras: [['Hora adicional de cobertura', '$25'], ['Reel vertical para redes (30 a 60 s)', '$20'], ['Sesión de fotos pre-boda (1 hora)', '$40'], ['Video completo de la ceremonia, sin cortes', '$30']],
    notes: ['Reserva de la fecha con el 50% de anticipo; el saldo se cancela el día del evento.', 'Entrega de fotos en 10 a 15 días y de videos en 20 a 30 días, por Google Drive.', 'Precios para eventos en Milagro; fuera de la ciudad se suma la movilización.', 'No incluye fotos impresas ni álbum físico (se pueden cotizar aparte).', 'Precios válidos por 30 días.'],
  },
  {
    id: 'iglesias', code: 'IGL', ask: ['Nombre de la iglesia', 'Ciudad', 'Persona encargada'],
    tab: 'Para iglesias',
    title: 'Multimedia para iglesias',
    sub: 'Contenido para redes, cobertura de cultos y apoyo a tu equipo de multimedia.',
    plans: [
      { about: 'Para iglesias que quieren comunicar con orden sus cultos y anuncios. Diseños para cada semana y la cobertura de un culto al mes para mantener informada a la congregación.',
        name: 'Básico', desc: 'Para mantener informada a la congregación.', price: '$50', unit: 'por mes',
        items: ['8 diseños (cultos, anuncios y versículos)', '4 historias diseñadas', 'Cobertura de fotos de 1 culto al mes', '30 fotos editadas'] },
      { about: 'Para ministerios que quieren llevar la prédica más allá del templo. Suma reels con fragmentos del mensaje y más cobertura de fotos para mostrar la vida de la iglesia.',
        name: 'Estándar', desc: 'Para llevar la palabra más lejos con video.', price: '$90', unit: 'por mes', featured: true,
        items: ['12 diseños (cultos, anuncios y versículos)', '2 reels con fragmentos de la prédica', '8 historias diseñadas', 'Cobertura de fotos de 2 cultos al mes', '60 fotos editadas'] },
      { about: 'Presencia digital completa para iglesias en crecimiento. Diseño, video, fotos y material para proyección, organizados en un calendario mensual de publicaciones.',
        name: 'Avanzado', desc: 'Presencia digital completa para tu iglesia.', price: '$150', unit: 'por mes',
        items: ['16 diseños (cultos, anuncios y versículos)', '4 reels con fragmentos de la prédica', '10 historias diseñadas', 'Cobertura de fotos de 4 cultos al mes', 'Plantillas para proyección (letras y anuncios)', 'Calendario de publicaciones'] },
    ],
    extrasTitle: 'Servicios para iglesias',
    extras: [['Flyer para campaña, congreso o evento especial', '$10 c/u'], ['Cobertura de evento especial (congreso, campaña, bautizos)', 'desde $50'], ['Capacitación al equipo de multimedia (por sesión)', '$25'], ['Proyecto a la medida: conversamos con el encargado o pastor', 'A convenir']],
    notes: ['Los paquetes mensuales se pagan al inicio de cada mes.', 'Precios pensados para ministerios; se pueden ajustar según la necesidad de la iglesia.', 'Cultos y eventos dentro de Milagro; fuera de la ciudad se suma la movilización.'],
  },
];

const ELOHIM_PRECIOS = {
  rows: [
    ['Camiseta Algodón 100%', 'Clásica y cómoda', '$15.00', '$18.50'],
    ['Camiseta Regular Fit', 'Corte clásico para el día a día', '$17.00', '$20.50'],
    ['Camiseta Oversize', 'Corte amplio, tendencia urbana', '$20.00', '$24.00'],
    ['Camiseta Acid Wash', 'Lavado ácido, cada prenda es única', '$24.00', '$29.00'],
    ['Buzo cuello redondo', 'Abrigado y cómodo, sin capucha', '$28.00', '$32.00'],
    ['Hoodie Oversize', 'Con capucha de doble forro, costuras reforzadas', '$35.00', '$40.00'],
    ['Hoodie Premium 450 g', '100% algodón, extra grueso, fit oversize', '$55.00', '$62.00'],
    ['Gorra bordada', 'Ajustable', '$14.00', '$18.00'],
    ['Taza', 'Ideal para regalo', '$7.50', '$9.50'],
  ],
  notes: ['En stock: entregas los fines de semana. Personalizadas: bajo pedido, con 50% de anticipo.', 'Tallas: S, M, L, XL (XXL bajo pedido). Pregunta por los colores disponibles.', 'Envíos a todo Ecuador; el costo de envío se calcula según la ciudad.'],
};

/* ---------- render ---------- */
(() => {
  const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Mensaje completo para WhatsApp: el cliente lo recibe listo y tú sabes al instante qué plan es.
  const datos = p => p.ask.map(a => `• ${a}: `).join('\n');
  const planMsg = (p, pl, n) => [
    'Hola Eduardo, vi tu portafolio y me interesa este plan:',
    '',
    `*${p.title} — ${pl.name}*`,
    `Código: ${p.code}-${n}`,
    `Precio: ${pl.price} (${pl.unit})`,
    '',
    '*Incluye:*',
    ...pl.items.map(it => `• ${it}`),
    '',
    '*Mis datos:*',
    datos(p),
    '',
    '¿Me confirmas disponibilidad y los siguientes pasos? Gracias.',
  ].join('\n');
  const customMsg = p => [
    'Hola Eduardo, vi tu portafolio y quiero un plan personalizado:',
    '',
    `*${p.title} — Plan a la medida*`,
    `Código: ${p.code}-P`,
    '',
    '*Lo que necesito:* ',
    '',
    '*Mis datos:*',
    datos(p),
    '',
    '¿Me ayudas con una propuesta? Gracias.',
  ].join('\n');

  const tabs = document.getElementById('priceTabs');
  const panels = document.getElementById('pricePanels');
  if (tabs && panels) {
    tabs.innerHTML = PRECIOS.map((p, i) =>
      `<button role="tab" aria-selected="${i === 0}" data-tab="${p.id}"${i === 0 ? ' class="active"' : ''}>${esc(p.tab)}</button>`).join('');

    panels.innerHTML = PRECIOS.map((p, i) => `
      <div class="price-panel${i === 0 ? ' active' : ''}" id="panel-${p.id}" role="tabpanel">
        <header class="pp-head"><h3>${esc(p.title)}</h3><p>${esc(p.sub)}</p></header>
        <div class="plans">
          ${p.plans.map((pl, n) => `
            <article class="plan${pl.featured ? ' featured' : ''}">
              ${pl.featured ? '<span class="plan-badge">Más elegido</span>' : ''}
              <h4>${esc(pl.name)}</h4>
              <p class="plan-desc">${esc(pl.desc)}</p>
              ${pl.about ? `<p class="plan-about">${esc(pl.about)}</p>` : ''}
              <div class="plan-price"><b>${esc(pl.price)}</b><span>${esc(pl.unit)}</span></div>
              <ul>${pl.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
              <a class="pill ${pl.featured ? 'pill-grad' : 'pill-line'}" target="_blank" rel="noopener"
                 href="${wa(planMsg(p, pl, n + 1))}">Lo quiero →</a>
            </article>`).join('')}
        </div>
        ${p.custom ? `
        <div class="custom-plan">
          <div><span class="kicker">Plan personalizado</span><h4>${esc(p.custom.title)}</h4><p>${esc(p.custom.text)}</p></div>
          <a class="pill pill-grad" target="_blank" rel="noopener" href="${wa(customMsg(p))}">A convenir · Escríbeme</a>
        </div>` : ''}
        <div class="pp-foot">
          <div class="extras"><h5>${esc(p.extrasTitle)}</h5>
            <ul class="${p.extras.length > 5 ? 'two-col' : ''}">${p.extras.map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join('')}</ul>
          </div>
          <div class="notes"><h5>A tener en cuenta</h5><ul>${p.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>
        </div>
      </div>`).join('');

    tabs.addEventListener('click', e => {
      const btn = e.target.closest('button[data-tab]');
      if (!btn) return;
      tabs.querySelectorAll('button').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
      panels.querySelectorAll('.price-panel').forEach(pn => pn.classList.toggle('active', pn.id === `panel-${btn.dataset.tab}`));
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  }

  const el = document.getElementById('elohimPrecios');
  if (el) {
    el.innerHTML = `
      <header class="ep-head">
        <div><span class="kicker">Lista de precios</span><h3>Viste tu fe</h3></div>
        <a class="pill pill-grad" target="_blank" rel="noopener" href="${wa('Hola, quiero hacer un pedido de ELOHIM.')}">Pedir por WhatsApp →</a>
      </header>
      <div class="ep-table" role="table">
        <div class="ep-row ep-th" role="row"><span>Producto</span><span>En stock<small>diseños Elohim</small></span><span>Personalizada<small>tu diseño o versículo</small></span></div>
        ${ELOHIM_PRECIOS.rows.map(([n, d, a, b]) => `
          <div class="ep-row" role="row"><span><b>${esc(n)}</b><small>${esc(d)}</small></span><span class="ep-a">${esc(a)}</span><span class="ep-b">${esc(b)}</span></div>`).join('')}
      </div>`;
    const extra = document.getElementById('elohimExtra') || el;
    extra.insertAdjacentHTML('beforeend', `
      <div class="custom-plan">
        <div><span class="kicker">Pedidos especiales</span><h4>¿Pedido para tu iglesia o grupo? Hablemos.</h4><p>Campamentos, congresos, ministerios o pedidos al por mayor: precio especial.</p></div>
        <a class="pill pill-grad" target="_blank" rel="noopener" href="${wa('Hola, quiero cotizar un pedido especial de ELOHIM para mi iglesia o grupo.')}">A convenir · Escríbeme</a>
      </div>
      <ul class="ep-notes">${ELOHIM_PRECIOS.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
  }
})();
