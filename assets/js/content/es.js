// Contenido en español. Todos los datos de producto, precios y servicios proceden
// del plan de marketing de Velora+ (Grupo F2). Las especificaciones de Haizea son
// objetivos de diseño pendientes de validación en pruebas.
export default {
  meta: {
    site: 'Velora+',
    description: 'Velora+: Haizea, la e-bike urbana de Velora, y los servicios Velora+ Care, Team y Free. Un taller Velora cercano, reparación o sustitución en 48 h, robo cubierto y una cuota conocida.',
    titles: {
      home: 'Velora+ · Haizea, la e-bike urbana que no te deja tirado',
      haizea: 'Haizea · e-bike urbana · Velora+',
      tech: 'Diseño y tecnología · Velora+',
      plus: 'Servicios Velora+ · Care, Team y Free',
      gallery: 'Galería · Velora+',
      brand: 'Nuestra marca · Velora+',
      contact: 'Contacto y prueba · Velora+',
      privacy: 'Privacidad · Velora+',
      notFound: 'Página no encontrada · Velora+'
    }
  },
  common: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    mainNav: 'Navegación principal',
    langLabel: 'Idioma',
    cta: 'Prueba Haizea',
    prov: 'Imagen provisional',
    provAlt: 'Ilustración provisional de una e-bike urbana genérica (no es una foto de Haizea)',
    targets: '* Especificaciones objetivo de diseño, pendientes de validación en pruebas.',
    vatIncl: 'IVA incluido',
    rrp: 'PVP recomendado, IVA incluido',
    soon: 'Próximamente',
    more: 'Saber más',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente'
  },
  nav: { home: 'Inicio', haizea: 'Haizea', tech: 'Diseño y tecnología', plus: 'Velora+', gallery: 'Galería', brand: 'Nuestra marca', contact: 'Contacto' },

  home: {
    eyebrow: 'Nueva Haizea · e-bike urbana',
    title: ['Tus 7 km,', 'sin sudar.'],
    lead: 'Haizea es la e-bike urbana de Velora. Puedes comprarla, alquilarla o conseguirla a través de tu empresa, y un taller Velora cercano se encarga de que siga rodando.',
    ctaPrimary: 'Descubre Haizea',
    ctaSecondary: 'Pide tu prueba',
    price: '2.099 €',
    priceNote: 'PVP recomendado, IVA incluido',
    careNote: 'Velora+ Care desde 29,90 €/mes',
    stats: [
      ['Motor', '250 W', 'Pedelec, asistencia hasta 25 km/h'],
      ['Batería', '≈ 500 Wh', 'Extraíble'],
      ['Autonomía', '80 km*', 'Objetivo de diseño'],
      ['Ruedas', '28″', 'Cuadro de paso bajo o medio']
    ],
    promiseEyebrow: 'Lo que vendemos',
    promiseTitle: 'No vendemos tecnología. Vendemos tranquilidad.',
    promiseLead: 'En la ciudad, lo que hace que la gente deje la bici es el robo, las averías y el tiempo sin ella. Por eso cada servicio Velora+ se apoya en cuatro promesas escritas en el contrato.',
    promises: [
      ['Tu taller, con nombre', 'Un taller Velora local cuida tu bici. Sabes quién es y dónde está.'],
      ['Reparada o sustituida en 48 h', 'Si no se puede arreglar en 48 horas, te damos otra bici (24 horas con Team Total).'],
      ['Robo cubierto', 'Con la franquicia indicada antes de firmar, sin letra pequeña.'],
      ['Una cuota conocida', 'Pagas un precio mensual cerrado. Sin sorpresas.']
    ],
    waysEyebrow: 'Tres formas de rodar',
    waysTitle: 'Cómprala, alquílala o consíguela con tu empresa.',
    ways: [
      { badge: 'Compra', title: 'Haizea', price: '2.099 €', small: 'PVP recomendado, IVA incluido',
        ticks: ['Garantía legal de 3 años', 'Garantía de cuadro de por vida para el primer propietario', 'Revisión gratuita a los 30 días', 'Añade Velora+ Care desde 29,90 €/mes'],
        link: 'Ver Haizea', to: 'haizea' },
      { badge: 'Para empresas', title: 'Velora+ Team', price: '59,90 € + IVA', small: 'por bici y mes · contrato de 24 meses',
        ticks: ['Bici, mantenimiento y piezas incluidos', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Portal de RR. HH. e informe para el plan de movilidad', 'Piloto en Bilbao, Madrid y Zaragoza'],
        link: 'Soluciones para empresas', to: 'plus', featured: true },
      { badge: 'Próximamente', title: 'Velora+ Free', price: '74,90 €/mes', small: 'IVA incluido · 12 meses',
        ticks: ['Bici, mantenimiento y piezas incluidos', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Reparación o sustitución en 48 h', 'Quédatela tras 12 meses con un 30 % de descuento'],
        link: 'Cómo funciona', to: 'plus' }
    ],
    whyEyebrow: 'Por qué Velora',
    whyTitle: '25 años haciendo bicis que duran.',
    why: [
      ['Hecha para repararse', 'Diseño y montaje en la UE con piezas estándar que cualquier taller Velora puede cambiar.'],
      ['Batería extraíble', 'Pensada para la norma europea que, desde febrero de 2027, exige baterías extraíbles y sustituibles por profesionales independientes.'],
      ['Un taller cerca', 'Vendemos a través de distribuidores especializados independientes, sobre todo en el norte y el centro de España.'],
      ['Garantía de cuadro de por vida', 'Para el primer propietario, además de la garantía legal de 3 años.'],
      ['Preparada para GPS', 'Haizea sale preparada para el localizador, que se instala al contratar Velora+.'],
      ['Una marca que sigue aquí', 'Velora lleva 25 años diseñando, montando y distribuyendo bicicletas.']
    ],
    streetEyebrow: 'En la calle',
    streetTitle: 'La campaña de lanzamiento.',
    streetLead: 'Haizea llega a las marquesinas con un mensaje sencillo: tus 7 km, sin sudar.',
    streetAlt: 'Simulación de la marquesina de Haizea instalada en una parada de autobús urbana',
    streetLink: 'Ver la galería',
    bandTest: ['Pruébala en tu ruta', 'Haz la prueba en tu propio recorrido, con tu taller Velora.', 'Pide tu prueba'],
    bandBiz: ['¿Tu empresa necesita un plan de movilidad?', 'La Ley 9/2025 obliga a los centros de trabajo de más de 200 personas (o 100 por turno) a tener un plan de movilidad sostenible que incluya la bici. Velora+ Team lo pone en marcha.', 'Habla con nosotros']
  },

  haizea: {
    eyebrow: 'Haizea · urbana esencial',
    title: 'Haizea, el viento a favor.',
    lead: 'En euskera, Haizea significa «el viento». Es nuestra e-bike urbana esencial: pensada para ir cada día al trabajo, con todo lo necesario y piezas estándar que cualquier taller Velora puede reparar.',
    chips: ['Pedelec 250 W', 'Batería extraíble ≈ 500 Wh', 'Hasta 80 km*', 'Ruedas de 28″'],
    price: '2.099 €',
    priceNote: 'PVP recomendado, IVA incluido',
    ctaTest: 'Pide tu prueba',
    ctaCare: 'Añade Velora+ Care',
    includedTitle: 'Al comprarla',
    included: ['Garantía legal de 3 años', 'Garantía de cuadro de por vida para el primer propietario', 'Revisión gratuita a los 30 días', 'Montada y entregada por tu distribuidor Velora'],
    specTitle: 'Especificaciones',
    specs: [
      ['Uso', 'Urbana, para el día a día'],
      ['Cuadro y ruedas', '28″; paso bajo o medio'],
      ['Motor', 'Buje trasero de 250 W'],
      ['Asistencia', 'Hasta 25 km/h (pedelec)'],
      ['Batería y autonomía', '≈ 500 Wh, extraíble; hasta 80 km'],
      ['Transmisión', 'Cadena de 7 velocidades'],
      ['Frenos', 'Disco hidráulico'],
      ['Equipamiento', 'Luces integradas, guardabarros y portabultos'],
      ['Antirrobo', 'Preparada para GPS (localizador con Velora+)'],
      ['Precio', '2.099 € (PVP recomendado, IVA incluido)']
    ],
    advEyebrow: 'Ventajas',
    advTitle: 'Lo que la hace diferente.',
    adv: [
      ['Cuidada cerca de casa', 'La monta y la revisa un distribuidor especializado, no una caja que llega a tu portal.'],
      ['Sin piezas atrapadas', 'Piezas estándar: ninguna reparación depende de un repuesto que solo tiene una marca.'],
      ['Lista para 2027', 'Batería extraíble y sustituible, como pide la nueva norma europea.'],
      ['Tres formas de tenerla', 'Cómprala, consíguela con Velora+ Team o, próximamente, alquílala con Velora+ Free.']
    ],
    rangeEyebrow: 'La gama Velora',
    rangeTitle: 'Cuatro bicis, dos familias.',
    rangeLead: 'Los nombres vienen del euskera: las urbanas, del aire; las plegables, del rayo.',
    rangeRows: ['Tipo', 'Cuadro y ruedas', 'Motor', 'Batería y autonomía', 'Transmisión', 'Precio'],
    range: [
      ['Haizea', 'urbana esencial', 'Urbana', '28″; paso bajo o medio', '250 W, buje trasero', '≈ 500 Wh; 80 km', 'Cadena 7 velocidades', '2.099 €'],
      ['Bare', 'urbana premium', 'Urbana', '28″; paso bajo o medio', '250 W, motor central hasta 80 Nm', '≈ 625 Wh; 100 km', 'Correa Gates + buje Shimano Nexus 5', '3.199 €'],
      ['Tximista', 'plegable esencial', 'Plegable', '20″; ≤ 18 kg', '250 W, buje trasero', '≈ 360 Wh; 50 km', 'Cadena 7 velocidades', '1.999 €'],
      ['Oinaztu', 'plegable premium', 'Plegable', '20″ compacta; ≤ 16 kg', '250 W, buje trasero con sensor de par', '≈ 400 Wh; 55 km', 'Buje interno de 3 velocidades', '2.499 €']
    ],
    rangeNote: 'Precios: PVP recomendado, IVA incluido. Baterías extraíbles en todos los modelos.'
  },

  tech: {
    eyebrow: 'Diseño y tecnología',
    title: 'Sencilla de usar. Fácil de reparar.',
    lead: 'Cada decisión de diseño de Haizea persigue lo mismo: que la bici siga funcionando todos los días y que cualquier taller Velora pueda ponerla a punto.',
    features: [
      { view: 'hub', k: '01 · Motor', t: 'Motor de 250 W en el buje trasero', p: 'La asistencia llega hasta 25 km/h, el límite legal de una bicicleta de pedaleo asistido. Es la configuración más sencilla de la gama urbana.' },
      { view: 'battery', k: '02 · Batería', t: 'Batería extraíble de ≈ 500 Wh', p: 'Hasta 80 km de autonomía (objetivo de diseño). Se extrae para cargarla en casa o en la oficina y está pensada para el Reglamento (UE) 2023/1542, que desde el 18 de febrero de 2027 exige que un profesional independiente pueda sustituirla. Con cualquier servicio Velora+, la batería se cambia si baja del 70 % de su capacidad.' },
      { view: 'drivetrain', k: '03 · Transmisión y frenos', t: '7 velocidades y frenos de disco hidráulicos', p: 'Componentes estándar que cualquier distribuidor Velora puede ajustar o sustituir. Nada de piezas propietarias que dejen la bici parada esperando un repuesto.' },
      { view: 'cockpit', k: '04 · Luces y app', t: 'Luces integradas y un botón para cuando algo falla', p: 'Luces, guardabarros y portabultos de serie. Con Velora+, el botón «Tengo un problema» de la app reserva la reparación con tu taller o activa la sustitución según reglas escritas.' },
      { view: 'rack', k: '05 · Antirrobo', t: 'Preparada para GPS', p: 'Haizea sale preparada para el localizador GPS, que se instala al contratar Velora+ Care. Las bicis de Velora+ Team y Free lo llevan siempre.' }
    ],
    madeEyebrow: 'Cómo la hacemos',
    madeTitle: 'Diseñada y montada en la UE.',
    madeLead: 'Velora diseña y monta sus bicis en la UE a partir de piezas estándar y reparables. Es la misma forma de trabajar que nos ha mantenido 25 años en las tiendas especializadas.',
    made: [
      ['Piezas estándar', 'Cualquier taller Velora puede montarlas y cambiarlas.'],
      ['Garantía de cuadro de por vida', 'Para el primer propietario, además de la garantía legal de 3 años.'],
      ['Batería con respaldo', 'Sustitución si baja del 70 % de capacidad con cualquier servicio Velora+.']
    ]
  },

  plus: {
    eyebrow: 'Servicios Velora+',
    title: 'El servicio que mantiene tu bici en marcha.',
    lead: 'Velora+ es la capa de servicio de Velora: un taller local con nombre, reparación o sustitución en 48 horas, robo cubierto y una cuota mensual conocida.',
    plans: [
      { id: 'care', badge: 'Para quien ya tiene una Velora', title: 'Velora+ Care',
        price: '29,90 €/mes', small: 'Haizea y Tximista · 32,90 €/mes en Bare y Oinaztu · IVA incluido',
        extra: 'Mensual o anual (pago anual al precio de 10 meses).',
        ticks: ['Revisión anual y mano de obra de las reparaciones', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Bici de préstamo si una reparación tarda más de 48 h', 'Revisión de batería y localizador GPS', 'Piezas con un 20 % de descuento'] },
      { id: 'team', badge: 'Para empresas', title: 'Velora+ Team', featured: true,
        price: '59,90 € + IVA', small: 'por bici y mes · Team Total: 74,90 € + IVA · 56,90 € + IVA desde 50 bicis',
        extra: 'Contrato de 24 meses y al menos 10 bicis por sede. Piloto en Bilbao, Madrid y Zaragoza.',
        ticks: ['Haizea o Tximista, con mantenimiento y piezas incluidos', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Un día de servicio en el centro de trabajo al año', 'Portal de RR. HH., una factura e informe trimestral para el plan de movilidad', 'Team Total: daños propios (franquicia de 50 €), sustitución en 24 h, bici de reserva en la sede y dos días de servicio'] },
      { id: 'free', badge: 'Próximamente', title: 'Velora+ Free',
        price: '74,90 €/mes', small: 'IVA incluido · 12 meses (o 84,90 €/mes con permanencia flexible de 3 meses)',
        extra: 'Tras 12 meses, puedes comprar tu bici al 70 % de su PVP: Haizea 1.469 €, Tximista 1.399 €.',
        ticks: ['Haizea o Tximista, con mantenimiento y piezas incluidos', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Reparación o sustitución en 48 h', 'Tu taller Velora local'] }
    ],
    upgrades: 'Con Velora+ Team, cada empleado puede pasar a Bare o a Oinaztu por 14,90 € o 8,90 € + IVA al mes, a través de su nómina.',
    stepsEyebrow: 'Cómo funciona',
    stepsTitle: 'Tres momentos que importan.',
    steps: [
      ['Prueba en tu ruta', 'Haces la prueba en tu propio recorrido, no alrededor de la tienda.'],
      ['Entrega en 15 minutos', 'Te llevas un resumen de una página con la cuota, la franquicia y las condiciones de salida.'],
      ['El botón «Tengo un problema»', 'Reserva la reparación con tu taller o activa la sustitución según reglas escritas.'],
      ['Tu taller de siempre', 'Un taller Velora con nombre cuida tu bici durante todo el contrato.']
    ],
    bizEyebrow: 'Para empresas',
    bizTitle: 'Tu plan de movilidad, en marcha.',
    bizLead: 'Empezamos con un diagnóstico del plan de movilidad con RR. HH. y un piloto en una sede. La plantilla elige su bici en el portal, el distribuidor local la entrega y la mantiene, y la empresa recibe una sola factura y un informe trimestral de trayectos anonimizados para su plan.',
    bizCta: 'Solicita un diagnóstico',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      ['¿Qué pasa si me roban la bici?', 'El robo está cubierto en todos los servicios Velora+, con una franquicia de 150 € que conoces antes de firmar. Team Total añade daños propios con una franquicia de 50 €.'],
      ['¿Y si la reparación tarda?', 'Si no se puede reparar en 48 horas, te damos otra bici (24 horas con Team Total). Con Velora+ Care tienes bici de préstamo cuando la reparación tarda más de 48 horas.'],
      ['¿Puedo quedarme la bici de Velora+ Free?', 'Sí. Tras 12 meses puedes comprarla al 70 % del PVP de una bici nueva: 1.469 € la Haizea y 1.399 € la Tximista.'],
      ['¿Qué bicis incluye Velora+ Team?', 'Haizea y Tximista. Cada empleado puede subir a Bare o a Oinaztu pagando la diferencia en nómina.'],
      ['¿La bici de empresa tributa?', 'Una bici pagada por la empresa puede considerarse retribución en especie, así que cada empresa debe confirmar su tratamiento fiscal.']
    ]
  },

  gallery: {
    eyebrow: 'Galería',
    title: 'Haizea, de cerca.',
    lead: 'Vistas del producto, detalles de componentes y la campaña de lanzamiento. Las imágenes de la bicicleta son ilustraciones provisionales hasta disponer de fotografía de producto.',
    filters: { all: 'Todo', bike: 'Bicicleta', detail: 'Detalles', campaign: 'Campaña', brand: 'Marca' },
    items: {
      side: 'Vista lateral',
      sideDark: 'Vista lateral sobre Forest',
      hub: 'Motor en el buje trasero',
      battery: 'Batería extraíble',
      drivetrain: 'Transmisión de 7 velocidades',
      cockpit: 'Manillar, pantalla y luz',
      rack: 'Portabultos y luz trasera',
      poster: 'Marquesina de lanzamiento',
      street: 'Simulación en una parada',
      wordmark: 'Logotipo horizontal',
      icon: 'Icono',
      app: 'Icono de app'
    }
  },

  brand: {
    eyebrow: 'Nuestra marca',
    title: 'Una marca española con 25 años sobre ruedas.',
    lead: 'Velora Mobility, S.L. lleva 25 años diseñando, montando y distribuyendo bicicletas a través de distribuidores especializados independientes, sobre todo en el norte y el centro de España. Ahora llevamos esa forma de trabajar a la movilidad eléctrica urbana.',
    whoEyebrow: 'Quiénes somos',
    whoTitle: 'Una marca para la bici y otra para el servicio.',
    who: [
      ['Velora', 'Da nombre a las cuatro bicis y lleva consigo 25 años de confianza.'],
      ['Velora+', 'Da nombre solo a los servicios: el «+» es la capa de servicio, vendida por los mismos distribuidores.']
    ],
    propEyebrow: 'Propuesta de valor',
    prop: 'Para quien necesita su bici cada día laborable, y para las empresas que quieren que su plantilla pedalee, Velora es la e-bike que puedes comprar, alquilar o conseguir con tu empresa y que te mantiene en marcha sin sorpresas, porque un taller Velora local cuida cada bici con reglas escritas de reparación o sustitución.',
    valuesEyebrow: 'Lo que defendemos',
    values: [
      ['Tranquilidad', 'Lo que vendemos no es una pantalla: es poder contar con tu bici.'],
      ['Calidad de servicio', 'Un taller con nombre y plazos escritos en el contrato.'],
      ['Coste previsible', 'Una cuota conocida y la franquicia clara antes de firmar.'],
      ['Reparabilidad', 'Piezas estándar y baterías que se pueden sustituir.']
    ],
    namesEyebrow: 'Nombres del norte',
    namesTitle: 'Cuatro nombres en euskera.',
    names: [['Haizea', '«el viento»'], ['Bare', '«calma»'], ['Tximista', '«rayo»'], ['Oinaztu', '«destellar»']],
    idEyebrow: 'Identidad visual',
    idTitle: 'Logotipo, color y tipografía.',
    tagline: 'Your city. Your freedom. Zero worries.',
    taglineEs: 'Tu ciudad. Tu libertad. Cero preocupaciones.',
    logos: ['Logotipo horizontal', 'Icono', 'Icono de app'],
    palette: [['Forest', '#123D32'], ['Ivory', '#F5F3EB'], ['Lime', '#C7F36B']],
    type: [['Poppins', 'Titulares y logotipo'], ['Inter', 'Textos e interfaz']]
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Hablemos.',
    lead: 'Pide una prueba de Haizea, información para tu empresa o resuelve cualquier duda. Te pondremos en contacto con el taller Velora más cercano.',
    tabs: { test: 'Pedir una prueba', biz: 'Empresas', info: 'Información' },
    after: ['Qué pasa después', [
      ['Leemos tu mensaje', 'Lo revisa el equipo de Velora.'],
      ['Te asignamos un taller', 'El taller Velora más cercano a tu ruta.'],
      ['Quedamos para la prueba', 'En tu propio recorrido.']
    ]]
  },

  forms: {
    name: 'Nombre y apellidos', email: 'Correo electrónico', phone: 'Teléfono', optional: '(opcional)',
    city: 'Ciudad', cityOther: 'Otra', model: 'Bici que quieres probar', company: 'Empresa', staff: 'Personas en el centro de trabajo',
    staffOpts: ['Menos de 100', '100–200', 'Más de 200'],
    message: 'Mensaje', choose: 'Elige una opción',
    privacy: 'He leído y acepto la', privacyLink: 'política de privacidad',
    send: 'Enviar', sending: 'Enviando…',
    errors: { required: 'Este campo es obligatorio.', email: 'Escribe un correo válido.', privacy: 'Debes aceptar la política de privacidad.' },
    ok: '¡Gracias! Hemos recibido tu mensaje.',
    fail: 'No se ha podido enviar. Inténtalo de nuevo más tarde.',
    demo: 'Versión de demostración: el formulario funciona, pero todavía no está conectado a un buzón, así que tus datos no se han enviado.'
  },

  privacy: {
    eyebrow: 'Legal',
    title: 'Política de privacidad',
    lead: 'Texto provisional, pendiente de revisión legal antes de la publicación definitiva.',
    blocks: [
      ['Responsable', 'Velora Mobility, S.L. Los datos de contacto del responsable se completarán antes de la publicación definitiva.'],
      ['Qué datos tratamos', 'Los que nos das en los formularios: nombre, correo electrónico y, si los indicas, teléfono, empresa, ciudad y mensaje.'],
      ['Para qué', 'Para responder a tu solicitud, organizar una prueba con un taller Velora o enviarte la información que pidas.'],
      ['Base jurídica', 'Tu consentimiento, que puedes retirar en cualquier momento.'],
      ['Conservación', 'El tiempo necesario para atender tu solicitud.'],
      ['Tus derechos', 'Acceso, rectificación, supresión, oposición, limitación y portabilidad, y reclamar ante la Agencia Española de Protección de Datos.'],
      ['Cookies', 'Este sitio no usa cookies. Solo guarda en tu navegador el idioma que eliges.']
    ]
  },

  footer: {
    explore: 'Explora', services: 'Servicios', lang: 'Idioma',
    care: 'Velora+ Care', team: 'Velora+ Team', free: 'Velora+ Free',
    rights: 'Velora Mobility, S.L.',
    provNote: 'Las imágenes de producto son ilustraciones provisionales.',
    privacy: 'Privacidad'
  },

  notFound: { title: 'Esta página no existe.', lead: 'Puede que el enlace esté mal o que la página se haya movido.', back: 'Volver al inicio' }
};
