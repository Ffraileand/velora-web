// Contenido en español. Todos los datos de producto, precios y servicios proceden
// del plan de marketing de Velora+ (Grupo F2). Las especificaciones de Haizea son
// objetivos de diseño pendientes de validación en pruebas.
export default {
  meta: {
    site: 'Velora',
    description: 'Velora: e-bikes urbanas y plegables, bicis de montaña y urbanas, y los servicios Velora+ Care, Team y Free. Un taller Velora cercano, reparación o sustitución en 48 h, robo cubierto y una cuota conocida.',
    titles: {
      home: 'Velora · Haizea, la e-bike urbana que no te deja tirado',
      haizea: 'Haizea · e-bike urbana · Velora',
      tech: 'Diseño y tecnología · Velora',
      plus: 'Servicios Velora+ · Care, Team y Free',
      gallery: 'Galería · Velora',
      brand: 'Nuestra marca · Velora',
      contact: 'Contacto y prueba · Velora',
      business: 'Empresas · Velora+ Team y Ley 9/2025',
      strategy: 'Estrategia de marketing · Velora',
      privacy: 'Privacidad · Velora',
      ebikes: 'E-bikes Velora · Haizea, Bare, Tximista y Oinaztu',
      bare: 'Bare · e-bike urbana premium · Velora',
      tximista: 'Tximista · e-bike plegable · Velora',
      oinaztu: 'Oinaztu · e-bike plegable premium · Velora',
      bikes: 'Bicis de montaña y urbanas · Velora'
    }
  },
  common: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    mainNav: 'Navegación principal',
    langLabel: 'Idioma',
    cta: 'Prueba Haizea',
    targets: '* Especificaciones objetivo de diseño, pendientes de validación en pruebas.',
    vatIncl: 'IVA incluido',
    rrp: 'PVP recomendado, IVA incluido',
    soon: 'Próximamente',
    more: 'Saber más',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente',
    sticky: 'Pide tu prueba'
  },
  nav: { home: 'Inicio', ebikes: 'E-bikes', modelsMenu: 'Ver los modelos de e-bikes', allEbikes: 'Todas las e-bikes', haizea: 'Haizea', bare: 'Bare', tximista: 'Tximista', oinaztu: 'Oinaztu', bikes: 'Bicis', tech: 'Tecnología', plus: 'Velora+', gallery: 'Galería', brand: 'Nuestra marca', business: 'Empresas', contact: 'Contacto', strategy: 'Estrategia de marketing' },

  home: {
    rangeE: ['E-bikes Velora', 'Haizea, Bare, Tximista y Oinaztu', 'Urbanas y plegables, con motor de 250 W →'],
    rangeB: ['Bicis Velora', 'Montaña y urbanas', 'Sin motor, en tu distribuidor Velora →'],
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
    streetAlt: 'Marquesina de Haizea instalada en una parada de autobús (montaje fotográfico)',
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
    title: 'Bicis Velora, de cerca.',
    lead: 'Bicis, e-bikes, detalles de Haizea y la campaña de lanzamiento. Las imágenes de producto son renders e ilustraciones conceptuales.',
    filters: { all: 'Todo', bike: 'Bicis', ebike: 'E-bikes', detail: 'Detalles de Haizea', campaign: 'Campaña' },
    items: {
      bateria: 'Batería extraíble',
      manillar: 'Manillar y potencia',
      transmision: 'Transmisión y pedales',
      'buje-trasero': 'Buje trasero y disco de freno',
      portabultos: 'Portabultos y luz trasera',
      'freno-delantero': 'Freno de disco delantero',
      side: 'Vista lateral',
      sideDark: 'Vista lateral sobre Forest',
      hub: 'Motor en el buje trasero',
      battery: 'Batería extraíble',
      drivetrain: 'Transmisión de 7 velocidades',
      cockpit: 'Manillar, pantalla y luz',
      rack: 'Portabultos y luz trasera',
      montana: 'Bici de montaña',
      bidea: 'Bidea · urbana', egunero: 'Egunero · uso diario', errepide: 'Errepide · carretera', mendi: 'Mendi · montaña',
      bare: 'Bare · e-bike urbana premium', tximista: 'Tximista · e-bike plegable', oinaztu: 'Oinaztu · e-bike plegable premium',
      urbana: 'Bici urbana',
      poster: 'Marquesina de lanzamiento',
      street: 'Instalada en una parada',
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
      ['Velora', 'Da nombre a las bicis (e-bikes y gama convencional) y lleva consigo 25 años de confianza.'],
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
    names: [['Haizea', '«el viento»'], ['Bare', '«calma»'], ['Tximista', '«rayo»'], ['Oinaztu', '«destellar»']]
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
    lead: 'Los formularios de esta web son una demo académica: no envían ni guardan ningún dato.',
    blocks: [
      ['Responsable', 'Velora Mobility, S.L., empresa ficticia de un proyecto académico del MBA.'],
      ['Qué datos tratamos', 'Ninguno. Los formularios comprueban que los campos estén bien rellenados y muestran una confirmación, pero no envían ni guardan los datos.'],
      ['En una versión real', 'Los datos se usarían solo para responder a tu solicitud, con tu consentimiento, y podrías ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y reclamar ante la Agencia Española de Protección de Datos.'],
      ['Cookies', 'Este sitio no usa cookies. Solo guarda en tu navegador el idioma que eliges y, durante la visita, el camino elegido en la portada y el origen de la campaña.']
    ]
  },

  footer: {
    explore: 'Explora', services: 'Servicios', lang: 'Idioma',
    care: 'Velora+ Care', team: 'Velora+ Team', free: 'Velora+ Free',
    rights: 'Velora Mobility, S.L.',
    provNote: 'Imágenes de producto: renders e ilustraciones conceptuales.',
    strategy: 'Estrategia de marketing',
    privacy: 'Privacidad'
  },


  media: {
    caption: 'Render conceptual',
    side: 'Render conceptual de Haizea, e-bike urbana de cuadro bajo en verde Forest con detalles Lime, guardabarros y portabultos, vista lateral',
    bateria: 'Detalle de la batería extraíble en el tubo inferior de Haizea',
    manillar: 'Detalle del manillar y la potencia de Haizea',
    transmision: 'Detalle de la transmisión y los pedales de Haizea',
    'buje-trasero': 'Detalle del buje trasero y el disco de freno de Haizea',
    portabultos: 'Detalle del portabultos, el guardabarros y la luz trasera de Haizea',
    'freno-delantero': 'Detalle del freno de disco hidráulico delantero de Haizea',
    montana: 'Render conceptual de una bici de montaña Velora en verde Forest, con horquilla de suspensión y neumáticos de tacos, sobre fondo de hormigón',
    urbana: 'Render conceptual de una bici urbana Velora en verde Forest, de manillar plano y frenos de disco, junto a una pared blanca',
    illus: 'Ilustración conceptual',
    bidea: 'Ilustración de Bidea, bici urbana Velora de cuadro diamante verde Forest con guardabarros, luces y neumáticos de flanco marrón',
    egunero: 'Ilustración de Egunero, bici Velora de paso bajo en color Ivory con portabultos, guardabarros y neumáticos de flanco marrón',
    errepide: 'Ilustración de Errepide, bici de carretera Velora verde oscuro con manillar curvo y llantas de perfil alto',
    mendi: 'Ilustración de Mendi, bici de montaña Velora en color Lime con horquilla de suspensión y neumáticos de tacos',
    bare: 'Ilustración de Bare, e-bike urbana Velora verde oscuro de cuadro medio, con motor central, correa, guardabarros y luces',
    tximista: 'Ilustración de Tximista, e-bike plegable Velora de 20″ en verde Forest con batería en el cuadro y guardabarros',
    oinaztu: 'Ilustración de Oinaztu, e-bike plegable Velora de 20″ en color Ivory con batería en el cuadro',
    pending: 'Imagen pendiente',
    pendingAlt: 'Imagen pendiente de {name}: todavía no hay render de este modelo'
  },

  paths: {
    eyebrow: 'Elige tu camino',
    title: '¿Cómo vas a usar Velora?',
    individual: {
      label: 'Voy a trabajar en bici', go: 'Ir a Velora+', desc: 'Para quien pedalea cada día laborable.',
      steps: [['Conoce Haizea', 'haizea', ''], ['Pruébala en tu ruta', 'contact', 'tipo=prueba'], ['Elige Velora+ Care o Free', 'plus', '']],
      eyebrow: 'Nueva Haizea · e-bike urbana', title: ['Tus 7 km,', 'sin sudar.'],
      lead: 'Haizea es la e-bike urbana de Velora. Puedes comprarla, alquilarla o conseguirla a través de tu empresa, y un taller Velora cercano se encarga de que siga rodando.',
      cta1: ['Descubre Haizea', 'haizea', ''], cta2: ['Pide tu prueba', 'contact', 'tipo=prueba']
    },
    business: {
      label: 'Soy una empresa', go: 'Ir a Empresas', desc: 'Para RR. HH. y responsables de movilidad.',
      steps: [['Plan de movilidad (Ley 9/2025)', 'business', ''], ['Velora+ Team', 'plus', ''], ['Solicita un diagnóstico', 'contact', 'tipo=empresas']],
      eyebrow: 'Velora+ Team · para empresas', title: ['Tu plan de movilidad,', 'en marcha.'],
      lead: 'La Ley 9/2025 obliga a los centros de trabajo de más de 200 personas (o 100 por turno) a tener un plan de movilidad sostenible que incluya la bici. Velora+ Team pone las bicis, el mantenimiento y el informe.',
      cta1: ['¿Tu centro está obligado?', 'business', ''], cta2: ['Solicita un diagnóstico', 'contact', 'tipo=empresas'],
      price: '59,90 € + IVA', priceNote: 'por bici y mes · contrato de 24 meses'
    },
    chosen: 'Elegido'
  },

  calc: {
    eyebrow: '¿Cuánto te cuesta llegar al trabajo?',
    title: 'Pon números a tu trayecto.',
    lead: 'Mueve los valores para comparar lo que te cuesta hoy el coche con Velora+.',
    fields: { km: 'Kilómetros al día (ida y vuelta)', days: 'Días de trabajo al mes', fuel: 'Precio del combustible (€/l)', cons: 'Consumo del coche (l/100 km)', park: 'Aparcamiento al día (€)' },
    assumption: 'supuesto del equipo',
    car: 'Tu coche (combustible y aparcamiento)', free: 'Velora+ Free', haizea: 'Haizea + Velora+ Care', soon: 'próximamente',
    perMonth: '/mes',
    formulasTitle: 'Cómo lo calculamos',
    formulas: [
      'Coche = km al día × días al mes × consumo ÷ 100 × precio del combustible + aparcamiento × días al mes',
      'Velora+ Free = 74,90 € al mes (IVA incluido)',
      'Haizea + Care = 2.099 € ÷ 36 meses + 29,90 € = 88,21 € al mes'
    ],
    note: 'El coste del coche solo incluye combustible y aparcamiento: no cuenta seguro, mantenimiento, impuestos ni amortización. Repartir Haizea en 36 meses, sin intereses, es un supuesto del equipo, igual que los valores iniciales.',
    cta: 'Pide tu prueba en tu ruta'
  },

  quiz: {
    eyebrow: '¿Qué Velora es para mí?',
    title: 'Tres preguntas, una recomendación.',
    questions: [
      { id: 'commute', t: '¿Cómo llegas hoy al trabajo?', o: [['car', 'En coche'], ['transit', 'En transporte público'], ['bike', 'En bici'], ['other', 'De otra forma']] },
      { id: 'own', t: '¿Prefieres tener la bici o una cuota sin preocupaciones?', o: [['own', 'Quiero que sea mía'], ['fee', 'Prefiero una cuota mensual'], ['company', 'La paga mi empresa']] },
      { id: 'train', t: '¿Combinas con tren o metro?', o: [['yes', 'Sí'], ['no', 'No']] }
    ],
    pending: 'Responde a las tres preguntas para ver tu recomendación.',
    resultEyebrow: 'Tu recomendación',
    cta: 'Pide tu prueba',
    services: { own: 'Velora+ Care', fee: 'Velora+ Free', company: 'Velora+ Team' },
    price: {
      own: { Haizea: '2.099 € + Care 29,90 €/mes', Tximista: '1.999 € + Care 29,90 €/mes' },
      fee: '74,90 €/mes · próximamente',
      company: '59,90 € + IVA/mes · lo paga tu empresa'
    },
    reasons: {
      commute: { car: 'Haces el trayecto sin depender del coche ni buscar aparcamiento.', transit: 'Vas a tu ritmo, sin depender de horarios.', bike: 'La asistencia hasta 25 km/h te ahorra el esfuerzo de cada día.', other: 'La asistencia hasta 25 km/h te lleva sin sudar.' },
      bike: { Haizea: 'Haizea: ruedas de 28″, con luces, guardabarros y portabultos de serie.', Tximista: 'Tximista: plegable, de 20″ y hasta 18 kg, para subirla al tren o al metro.' },
      service: { own: 'Velora+ Care: revisión anual, robo cubierto (franquicia de 150 €) y bici de préstamo si la reparación tarda más de 48 h.', fee: 'Velora+ Free: mantenimiento, piezas y robo cubierto incluidos, y te la puedes quedar tras 12 meses con un 30 % de descuento.', company: 'Velora+ Team: la paga tu empresa e incluye mantenimiento, piezas y robo cubierto.' }
    }
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que nos preguntan antes de dejar el coche',
    groups: [
      ['La bici', [
        ['¿Y si llueve o voy con ropa de trabajo?', 'Haizea lleva guardabarros y portabultos de serie: el agua no te salpica y llevas tus cosas sin cargar la espalda.'],
        ['¿Y las cuestas?', 'El motor de 250 W te asiste mientras pedaleas, hasta 25 km/h.'],
        ['¿Qué pasa con la batería en invierno?', 'Es extraíble, así que puedes cargarla dentro de casa o de la oficina. Con cualquier servicio Velora+ se sustituye si baja del 70 % de su capacidad.']
      ]],
      ['El servicio', [
        ['¿Y si la reparación tarda?', 'Si no se puede reparar en 48 horas, te damos otra bici (24 horas con Team Total). Con Velora+ Care tienes bici de préstamo cuando la reparación tarda más de 48 horas.'],
        ['¿Qué pasa si me roban la bici?', 'El robo está cubierto en todos los servicios Velora+, con una franquicia de 150 € que conoces antes de firmar. Team Total añade daños propios con una franquicia de 50 €.'],
        ['¿Qué bicis incluye Velora+ Team?', 'Haizea y Tximista. Cada empleado puede subir a Bare o a Oinaztu pagando la diferencia en nómina.']
      ]],
      ['El dinero', [
        ['¿Y si me mudo o cambio de trabajo?', 'Velora+ Free tiene una opción flexible de 84,90 €/mes con permanencia de 3 meses, y Velora+ Care se puede pagar mes a mes o al año.'],
        ['¿Puedo quedarme la bici de Velora+ Free?', 'Sí. Tras 12 meses puedes comprarla al 70 % del PVP de una bici nueva: 1.469 € la Haizea y 1.399 € la Tximista.'],
        ['¿La bici de empresa tributa?', 'Una bici pagada por la empresa puede considerarse retribución en especie, así que cada empresa debe confirmar su tratamiento fiscal.']
      ]]
    ]
  },

  waitlist: {
    title: 'Sé de los primeros en tu ciudad',
    lead: 'Velora+ Free llega pronto. Déjanos tu correo y tu ciudad.',
    send: 'Apuntarme'
  },

  confirm: {
    title: 'Solicitud recibida (demo académica)',
    lead: 'No se ha enviado ni guardado ningún dato. En una versión real, esto es lo que pasaría después:'
  },

  app: {
    label: 'Prototipo conceptual',
    title: 'Mi bici', bike: 'Haizea',
    battery: 'Batería', lock: 'Candado', lockOn: 'Activado', gps: 'GPS', gpsReady: 'Preparado',
    button: 'Tengo un problema',
    done: 'Reparación reservada con tu taller Velora. Si no está lista en 48 h, te damos otra bici.',
    reset: 'Volver'
  },

  business: {
    what: {
      eyebrow: 'Qué es Velora+ Team',
      title: 'E-bikes para tu plantilla, sin gestionar una flota.',
      paras: [
        'Velora+ Team es el servicio de Velora para empresas: la empresa paga una cuota mensual por bici y su plantilla va al trabajo en una e-bike Velora, con el mantenimiento, el seguro y el servicio incluidos.',
        'Cada persona elige una Haizea o una Tximista en el portal de RR. HH. y puede subir a Bare o a Oinaztu pagando la diferencia en nómina. El distribuidor Velora de la zona entrega las bicis y las mantiene.',
        'Empezamos con un piloto de 20 empresas en Bilbao, Madrid y Zaragoza.'
      ]
    },
    plans: [
      { badge: 'Team', name: 'Velora+ Team', price: '59,90 € + IVA', small: 'por bici y mes · 56,90 € + IVA desde 50 bicis',
        ticks: ['Haizea o Tximista, con todo el mantenimiento y las piezas', 'Robo y responsabilidad civil (franquicia de 150 €)', 'Reparación o sustitución en 48 h', 'Un día de servicio al año en el centro de trabajo', 'Portal de RR. HH. e informe para el plan de movilidad'] },
      { badge: 'Team Total', name: 'Velora+ Team Total', price: '74,90 € + IVA', small: 'por bici y mes · 71,90 € + IVA desde 50 bicis',
        ticks: ['Todo lo de Team', 'Daños propios (franquicia de 50 €)', 'Sustitución en 24 h', 'Bici de reserva en el centro de trabajo', 'Dos días de servicio al año'] }
    ],
    plansNote: 'Contrato de 24 meses y al menos 10 bicis por sede. Mejora a Bare (14,90 € + IVA al mes) o a Oinaztu (8,90 € + IVA al mes) en nómina. Team Total desde 50 bicis (71,90 €): supuesto del equipo, con la misma rebaja de 3 €.',
    benefits: {
      eyebrow: 'Beneficios',
      title: 'Para la empresa y para su plantilla.',
      groups: [
        ['Para la empresa', [
          'Una medida que cuenta para el plan de movilidad sostenible que exige la Ley 9/2025.',
          'Una sola factura y un informe trimestral de trayectos anonimizados para el plan.',
          'Sin flota que gestionar: el distribuidor local entrega y mantiene las bicis.',
          'Coste conocido: una cuota por bici y mes durante 24 meses.']],
        ['Para la plantilla', [
          'Una e-bike para ir a trabajar sin comprarla.',
          'Un taller Velora con nombre, cerca de casa o del trabajo.',
          'Reparación o sustitución en 48 h (24 h con Team Total) y robo cubierto.',
          'Prueba en su propia ruta, entrega de 15 minutos y botón «Tengo un problema» en la app.']]
      ]
    },
    request: {
      eyebrow: 'Cómo empezar',
      title: 'Solicita un diagnóstico.',
      lead: 'El equipo B2B de Velora atiende a cada empresa junto con el distribuidor Velora de su zona.',
      steps: [
        ['Envía el formulario', 'Elige «Empresas» en Contacto y cuéntanos el tamaño de tu centro.'],
        ['Diagnóstico con RR. HH.', 'Revisamos juntos el plan de movilidad de tu centro.'],
        ['Piloto en una sede', 'Empezamos con al menos 10 bicis en un centro de trabajo.']
      ],
      plus: 'Ver todos los servicios Velora+'
    },
    taxNote: 'Una bici pagada por la empresa puede contar como retribución en especie: cada empresa confirma el tratamiento fiscal.',
    eyebrow: 'Velora+ Team · empresas',
    title: 'Movilidad sostenible para tu plantilla.',
    lead: 'Para responsables de RR. HH. y de movilidad: comprueba si tu centro está obligado por la Ley 9/2025, calcula el coste de Velora+ Team y solicita un diagnóstico.',
    checker: {
      eyebrow: 'Comprobador', title: '¿Tu centro está obligado?',
      rule: 'La Ley 9/2025 obliga a los centros de trabajo de más de 200 personas, o de 100 por turno, a tener un plan de movilidad sostenible que incluya la bici.',
      site: 'Personas trabajadoras en el centro', shift: 'Personas en el turno más numeroso',
      yes: 'Según lo que indicas, tu centro supera el umbral y debe tener un plan de movilidad sostenible.',
      no: 'Según lo que indicas, tu centro no supera el umbral de más de 200 personas o 100 por turno.',
      empty: 'Introduce las cifras de tu centro.',
      note: 'Orientativo, confirmar con asesoría.'
    },
    stepsEyebrow: 'Cómo funciona', stepsTitle: 'Cuatro pasos, una sola factura.',
    steps: [
      ['Diagnóstico con RR. HH.', 'Revisamos contigo el plan de movilidad de tu centro.'],
      ['Piloto en una sede', 'Empezamos con al menos 10 bicis en un centro de trabajo.'],
      ['La plantilla elige en el portal', 'Cada persona elige su bici; el distribuidor local la entrega y la mantiene.'],
      ['Una factura y un informe trimestral', 'Con trayectos anonimizados para tu plan de movilidad.']
    ],
    sim: {
      eyebrow: 'Simulador', title: '¿Cuánto cuesta?',
      bikes: 'Número de bicis', plan: 'Plan', team: 'Team', total: 'Team Total',
      per: 'Precio por bici y mes', month: 'Total al mes (sin IVA)', vat: 'IVA (21 %)', withVat: 'Total al mes con IVA', contract: 'Contrato de 24 meses (sin IVA)',
      rules: 'Mínimo 10 bicis por sede y contrato de 24 meses. A partir de 50 bicis, 3 € menos por bici y mes (Team 56,90 €; Team Total 71,90 €).',
      teamInc: 'Team: bici, mantenimiento, piezas, robo y responsabilidad civil (franquicia de 150 €) y un día de servicio al año.',
      totalInc: 'Team Total: añade daños propios (franquicia de 50 €), sustitución en 24 h, bici de reserva y dos días de servicio.',
      note: 'Simulación orientativa con los precios de Velora+ Team.'
    },
    cta: 'Solicita un diagnóstico'
  },

  strategy: {
    eyebrow: 'Estrategia de marketing',
    title: 'Cómo pensamos esta web.',
    lead: 'El razonamiento de marketing detrás de cada sección.',
    targetsTitle: 'Públicos objetivo',
    targets: [
      ['Personas que van a trabajar en bici', 'Viajeros urbanos que pedalean cada día laborable. Tienen su camino desde la portada: Haizea, prueba en su ruta y Velora+ Care o Free.'],
      ['Empresas obligadas por la Ley 9/2025', 'Centros de más de 200 personas o 100 por turno. Tienen su propia página, con comprobador, simulador de costes y diagnóstico.']
    ],
    posTitle: 'Posicionamiento',
    archTitle: 'Arquitectura de marca',
    arch: [['Velora', 'Las bicis: Haizea, Bare, Tximista y Oinaztu.'], ['Velora+', 'La capa de servicio (Care, Team y Free), vendida por los mismos distribuidores.']],
    funnelTitle: 'Embudo y dónde está en la web',
    funnel: [
      ['Conocimiento', 'Campaña en marquesinas «Tus 7 km, sin sudar», con QR a la portada.'],
      ['Consideración', 'Calculadora del trayecto, cuestionario «¿Qué Velora es para mí?» y preguntas frecuentes.'],
      ['Conversión', 'Prueba en tu propia ruta y diagnóstico para empresas.'],
      ['Fidelización', 'Velora+ Care, un taller con nombre y la compra de la bici de Free tras 12 meses.']
    ],
    kpiTitle: 'Indicadores que seguiríamos',
    kpis: ['Solicitudes de prueba por ciudad', 'Tasa de paso de prueba a compra', 'Porcentaje de compradores que añaden Care', 'Diagnósticos B2B solicitados', 'Altas en la lista de espera de Velora+ Free'],
    qrTitle: 'Enlaces de la campaña (QR por ciudad)',
    qrLead: 'Cada marquesina lleva un QR con su ciudad, para medir las visitas que llegan de cada una:',
    note: 'Proyecto académico; Velora Mobility es una empresa ficticia y las cifras son supuestos del equipo.'
  },

  models: {
    haizea: { name: 'Haizea', kind: 'Urbana esencial', price: '2.099 €',
      blurb: 'La urbana para el día a día: 28″, motor en el buje trasero, luces, guardabarros y portabultos de serie.',
      services: 'Velora+ Care: 29,90 €/mes. También con Velora+ Team (a través de tu empresa) y, próximamente, Velora+ Free.' },
    bare: { name: 'Bare', kind: 'Urbana premium', price: '3.199 €',
      blurb: 'Para quien pedalea a diario y quiere el mínimo mantenimiento: motor central y correa, sin cadena.',
      services: 'Velora+ Care: 32,90 €/mes. Con Velora+ Team, la plantilla puede pasar a Bare por 14,90 € + IVA al mes en nómina.',
      page: {
        eyebrow: 'Bare · e-bike urbana premium',
        title: 'Bare. Calma, sin cadena.',
        lead: 'Bare significa «calma» en euskera. Es la urbana premium de Velora para quien pedalea cada día y quiere el mínimo mantenimiento: correa Gates y buje Shimano Nexus 5, sin cadena que limpiar ni cambiar.',
        chips: ['Motor central 250 W · hasta 80 Nm', 'Batería extraíble ≈ 625 Wh', 'Hasta 100 km*', 'Correa Gates'],
        specs: [
          ['Uso', 'Urbana premium, para el día a día'],
          ['Cuadro y ruedas', '28″; paso bajo o medio'],
          ['Motor', 'Central de 250 W, hasta 80 Nm (clase Bafang M420)'],
          ['Asistencia', 'Hasta 25 km/h (pedelec)'],
          ['Batería y autonomía', '≈ 625 Wh, extraíble; hasta 100 km'],
          ['Transmisión', 'Correa Gates + buje Shimano Nexus 5'],
          ['Equipamiento', 'Tija con suspensión y luces integradas'],
          ['Antirrobo', 'Localizador GPS'],
          ['Precio', '3.199 € (PVP recomendado, IVA incluido)']
        ],
        adv: [
          ['Sin cadena', 'Correa Gates y buje interno: no hay cadena que limpiar ni cambiar.'],
          ['Más autonomía', 'Batería de ≈ 625 Wh, extraíble, para hasta 100 km.'],
          ['Cuidada cerca de casa', 'La monta y la revisa un distribuidor especializado Velora.'],
          ['Lista para 2027', 'Batería extraíble y sustituible, como pide la nueva norma europea.']
        ]
      } },
    tximista: { name: 'Tximista', kind: 'Plegable esencial', price: '1.999 €',
      blurb: 'Plegable de 20″ y hasta 18 kg, para combinar la bici con el tren o el metro.',
      services: 'Velora+ Care: 29,90 €/mes. También con Velora+ Team (a través de tu empresa) y, próximamente, Velora+ Free.',
      page: {
        eyebrow: 'Tximista · e-bike plegable esencial',
        title: 'Tximista. Del tren a la oficina.',
        lead: 'Tximista significa «rayo» en euskera. Es la plegable de Velora para el primer y el último kilómetro: la pliegas, la subes al tren o al metro y sigues pedaleando hasta la puerta.',
        chips: ['Pedelec 250 W', 'Batería extraíble ≈ 360 Wh', 'Hasta 50 km*', 'Plegable 20″ · ≤ 18 kg'],
        specs: [
          ['Uso', 'Plegable, para combinar con el transporte público'],
          ['Cuadro y ruedas', '20″, plegable'],
          ['Peso', 'Hasta 18 kg'],
          ['Motor', 'Buje trasero de 250 W'],
          ['Asistencia', 'Hasta 25 km/h (pedelec)'],
          ['Batería y autonomía', '≈ 360 Wh, extraíble; hasta 50 km'],
          ['Transmisión', 'Cadena de 7 velocidades'],
          ['Antirrobo', 'Preparada para GPS (localizador con Velora+)'],
          ['Precio', '1.999 € (PVP recomendado, IVA incluido)']
        ],
        adv: [
          ['Sube al tren', 'Plegable de 20″ y hasta 18 kg, para el primer y el último kilómetro.'],
          ['Sin piezas atrapadas', 'Piezas estándar que cualquier distribuidor Velora puede cambiar.'],
          ['Lista para 2027', 'Batería extraíble y sustituible, como pide la nueva norma europea.'],
          ['Tres formas de tenerla', 'Cómprala, consíguela con Velora+ Team o, próximamente, alquílala con Velora+ Free.']
        ]
      } },
    oinaztu: { name: 'Oinaztu', kind: 'Plegable premium', price: '2.499 €',
      blurb: 'Plegado compacto y hasta 16 kg, con sensor de par, para llevarla cada día en Metro y Cercanías.',
      services: 'Velora+ Care: 32,90 €/mes. Con Velora+ Team, la plantilla puede pasar a Oinaztu por 8,90 € + IVA al mes en nómina.',
      page: {
        eyebrow: 'Oinaztu · e-bike plegable premium',
        title: 'Oinaztu. Plegar y seguir.',
        lead: 'Oinaztu significa «destellar» en euskera. Es la plegable premium de Velora, para quien la lleva cada día en Metro y Cercanías: plegado compacto, hasta 16 kg y motor con sensor de par.',
        chips: ['250 W con sensor de par', 'Batería extraíble ≈ 400 Wh', 'Hasta 55 km*', 'Plegado compacto · ≤ 16 kg'],
        specs: [
          ['Uso', 'Plegable premium, para llevarla cada día'],
          ['Cuadro y ruedas', '20″, plegado compacto para Metro y Cercanías'],
          ['Peso', 'Hasta 16 kg'],
          ['Motor', 'Buje trasero de 250 W con sensor de par'],
          ['Asistencia', 'Hasta 25 km/h (pedelec)'],
          ['Batería y autonomía', '≈ 400 Wh, extraíble; hasta 55 km'],
          ['Transmisión', 'Buje interno de 3 velocidades'],
          ['Frenos', 'Disco hidráulico'],
          ['Antirrobo', 'Localizador GPS'],
          ['Precio', '2.499 € (PVP recomendado, IVA incluido)']
        ],
        adv: [
          ['La más ligera', 'Hasta 16 kg y plegado compacto, para subirla cada día.'],
          ['Pedaleo natural', 'El sensor de par ajusta la ayuda a la fuerza con la que pedaleas.'],
          ['Cuidada cerca de casa', 'La monta y la revisa un distribuidor especializado Velora.'],
          ['Lista para 2027', 'Batería extraíble y sustituible, como pide la nueva norma europea.']
        ]
      } }
  },

  ebikes: {
    eyebrow: 'E-bikes Velora',
    title: 'Cuatro e-bikes, dos familias.',
    lead: 'Las urbanas llevan nombres del aire y las plegables, del rayo. Todas tienen motor de 250 W, batería extraíble y un taller Velora cerca.',
    familyEyebrow: 'Familia',
    families: [
      ['Urbanas: de puerta a puerta.', 'Ruedas de 28″ y cuadro de paso bajo o medio.', ['haizea', 'bare']],
      ['Plegables: del tren a la oficina.', 'Ruedas de 20″ para combinar la bici con el tren o el metro.', ['tximista', 'oinaztu']]
    ],
    see: 'Ver',
    others: 'Otras e-bikes Velora',
    bikesEyebrow: 'Sin motor',
    bikesTitle: '¿Buscas una bici sin motor?',
    bikesLead: 'Velora también diseña bicis de montaña y urbanas.',
    bikesCta: 'Ver bicis Velora'
  },

  bikes: {
    eyebrow: 'Bicis Velora',
    title: 'Bicis para cada camino.',
    lead: 'Llevamos 25 años diseñando, montando y distribuyendo bicicletas. Además de las e-bikes, Velora tiene bicis sin motor para la ciudad, el día a día, la carretera y la montaña, a la venta en distribuidores especializados.',
    filterLabel: 'Filtrar por tipo',
    all: 'Todas',
    useLabel: 'Uso recomendado:',
    models: [
      { key: 'bidea', name: 'Bidea', meaning: '«el camino»', kind: 'Urbana',
        text: 'Urbana de cuadro diamante y postura erguida, con guardabarros, luces y neumáticos de flanco marrón.',
        specs: [['Cuadro', 'Aluminio, cuadro diamante'], ['Cambio', 'Buje interno de 8 velocidades'], ['Ruedas', '700 × 40 mm, flanco marrón'], ['Frenos', 'Disco'], ['Equipamiento', 'Guardabarros, luces y cubrecadena']],
        use: 'trayectos por ciudad y paseos.' },
      { key: 'egunero', name: 'Egunero', meaning: '«cada día»', kind: 'Uso diario',
        text: 'Cuadro de paso bajo, fácil de subir con ropa de calle, y todo lo necesario para llevar cosas cada día.',
        specs: [['Cuadro', 'Aluminio, paso bajo'], ['Cambio', '7 velocidades'], ['Ruedas', '700 × 44 mm, flanco marrón'], ['Frenos', 'Disco'], ['Equipamiento', 'Portabultos, guardabarros, luces, cubrecadena y pata de cabra']],
        use: 'ir a trabajar, a clase o a la compra.' },
      { key: 'errepide', name: 'Errepide', meaning: '«carretera»', kind: 'Carretera',
        text: 'Bici de carretera de manillar curvo y llantas de perfil alto, con geometría cómoda para salidas largas.',
        specs: [['Cuadro', 'Aluminio, geometría endurance'], ['Cambio', '2 × 11 velocidades'], ['Ruedas', '700 × 28 mm, llanta de perfil alto'], ['Frenos', 'Disco hidráulico'], ['Manillar', 'Curvo, con cinta']],
        use: 'salidas por carretera y entrenamiento.' },
      { key: 'mendi', name: 'Mendi', meaning: '«montaña»', kind: 'Montaña',
        text: 'Rígida de montaña con horquilla de suspensión y ruedas de 29″ con tacos, para pistas y senderos.',
        specs: [['Cuadro', 'Aluminio, rígida'], ['Horquilla', 'Suspensión de 100 mm'], ['Cambio', '1 × 12 velocidades'], ['Ruedas', '29 × 2,3″, de tacos'], ['Frenos', 'Disco hidráulico']],
        use: 'pistas y senderos de montaña.' }
    ],
    note: 'Modelos conceptuales creados para el proyecto académico: imágenes ilustrativas y características orientativas. Tallas y precios, en tu distribuidor Velora. La gama también incluye bicis infantiles.',
    whyEyebrow: 'Por qué Velora',
    whyTitle: 'La misma bici, cuidada cerca.',
    why: [
      ['25 años haciendo bicis', 'Diseñamos, montamos y distribuimos bicicletas desde hace 25 años.'],
      ['Distribuidores especializados', 'Te la entrega y la revisa una tienda especializada, sobre todo en el norte y el centro de España.'],
      ['Garantía legal de 3 años', 'Como toda bici nueva, con la garantía legal de 3 años.'],
      ['Piezas estándar', 'Ninguna reparación depende de un repuesto que solo tiene una marca.']
    ],
    ctaEyebrow: 'Encuentra la tuya',
    ctaTitle: 'Pruébala en tu distribuidor.',
    ctaLead: 'Escríbenos y te decimos qué distribuidor Velora te queda más cerca.',
    ctaDealer: 'Encuentra tu distribuidor',
    ctaEbikes: 'Ver e-bikes'
  }
};
