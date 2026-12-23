import type { Messages } from './pt';

export const es: Messages = {
  locale: 'es',
  documentTitle: 'Prompt Recap: tu año en prompts',
  language: 'Idioma',
  months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  weekdays: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  periods: ['Madrugada', 'Mañana', 'Tarde', 'Noche'],
  hour: (h) => `${h} h`,
  untitled: 'Conversación sin título',
  sample: 'Datos de ejemplo',

  start: {
    edition: (year) => `edición ${year}`,
    title: 'Tu año en prompts, pantalla a pantalla',
    lead: 'Un repaso de tus conversaciones con Claude: temas, horarios y tu perfil del año, en un resumen animado para guardar y publicar en Instagram.',
    steps: ['Exporta tus datos', 'Elige el archivo', 'Mira y publica'],
    chooseFile: 'Elegir archivo',
    fileHint: 'El .zip con las conversaciones, no el manifest.json',
    fileReady: (size) => `${size} · listo para generar`,
    name: 'Tu nombre (opcional)',
    namePlaceholder: 'Cómo quieres aparecer al inicio',
    generate: 'Generar mi resumen',
    demo: 'Ver ejemplo',
    chooseYear: 'Elige el año',
    howTitle: 'Cómo obtener el archivo',
    how: [
      <>En Claude, abre Configuración, busca la sección de Privacidad y elige exportar tus datos.</>,
      <>Abre el enlace que recibes por correo y descarga el archivo. Su nombre empieza por <b>manifest</b> y termina en <b>.json</b>.</>,
      <>Ese archivo aún no tiene tus conversaciones, solo los enlaces para descargarlas. Ábrelo en un editor de texto o arrástralo a una pestaña del navegador.</>,
      <>Busca la parte con <b>"category": "conversations"</b> y copia la dirección de <b>export_url</b> que está justo encima:</>,
      <>Pega la dirección en el navegador donde iniciaste sesión en Claude. Se descargará <b>conversations-000.zip</b>.</>,
      <>Elige ese .zip aquí, sin descomprimirlo.</>,
    ],
    howNotes: [
      'Los enlaces duran 24 horas y pueden dejar de funcionar después del primer uso. Si no se abren, pide una nueva exportación. No compartas el manifest: sus enlaces llevan a tus datos.',
      'Si el correo ya trae un .zip en lugar del manifest, elígelo aquí directamente.',
    ],
    privacy: 'Todo se calcula en tu dispositivo. No se envía nada.',
    disclaimer: 'Proyecto independiente, sin vínculo con Anthropic. Claude es una marca de Anthropic.',
    sourceCode: 'Código en GitHub',
  },

  status: {
    loading: 'Reuniendo tus mejores conversaciones…',
    opening: (percent) => `Abriendo… ${percent}%`,
    found: (n, formatted) => (n === 1 ? '1 conversación encontrada.' : `${formatted} conversaciones encontradas.`),
    failed: (reason) => `No se pudo leer: ${reason}`,
  },

  errors: {
    invalidJson: 'el archivo no es un JSON válido.',
    noConversations: 'el archivo no tiene conversaciones.',
    corruptZip: 'el .zip está dañado o incompleto.',
    missingConversations: 'no hay ningún conversations.json dentro del .zip.',
    noDates: 'no hay mensajes con fecha en este archivo.',
    unknown: 'archivo no válido.',
  },

  phone: { conversations: 'charlas con Claude', profileNote: 'Libros, leyes y plazos.' },

  deck: {
    label: 'Resumen del año',
    close: 'Salir',
    previous: 'Anterior',
    next: 'Siguiente',
    play: 'Reproducir',
    pause: 'Pausar',
    speed: (speed) => `Velocidad: ${speed}`,
    changeSpeed: 'Cambiar velocidad',
  },

  slides: {
    opening: {
      title: (name) => `${name ? `${name}, este` : 'Este'} fue tu año con Claude`,
      text: 'Las pantallas avanzan solas. Toca ‹ › para ir a tu ritmo.',
    },
    numbers: {
      kicker: 'En números',
      title: 'Fueron muchas ideas compartidas',
      conversations: 'conversaciones',
      messages: 'mensajes',
      words: 'palabras',
      days: 'días con charla',
    },
    month: {
      kicker: 'Tu mes más activo',
      title: (month) => `${month} fue tu pico`,
      text: (count) => <>{count} mensajes solo en ese mes.</>,
    },
    hours: {
      kicker: 'Cuándo apareces',
      titles: ['Lo tuyo es la madrugada', 'Lo tuyo es la mañana', 'Lo tuyo es la tarde', 'Lo tuyo es la noche'],
      text: (hour, weekday) => `Tu hora estrella fue ${hour}, y el ${weekday} fue el día de la semana con más mensajes.`,
    },
    streak: {
      kicker: 'Racha récord',
      title: (days) => `${days === 1 ? 'día' : 'días seguidos'} hablando con Claude`,
      text: 'Sin saltarte ni un solo día.',
    },
    tokens: {
      kicker: 'Tokens en tus conversaciones (estimación)',
      title: 'tokens de texto intercambiados con Claude',
      you: 'Tú',
      pages: (n) => <>Eso equivale a <strong>{n} {n === 1 ? 'página' : 'páginas'}</strong> de un libro, más o menos.</>,
      books: (n, formatted, pages) => (
        <>Eso equivale a <strong>{formatted} {n === 1 ? 'libro' : 'libros'}</strong> de {pages} páginas, más o menos.</>
      ),
      note: 'Calculado con unos 4 caracteres por token, solo con el texto que aparece en las conversaciones. El consumo real es mayor, porque Claude relee la conversación con cada mensaje y también usa búsquedas, archivos e instrucciones internas.',
    },
    topics: { kicker: 'Temas del año', title: 'Las palabras que más aparecieron', empty: 'sin datos' },
    longest: {
      kicker: 'Tu conversación más larga',
      title: 'mensajes en una sola conversación',
      started: (day) => `empezó el ${day}`,
    },
    range: {
      kicker: 'De principio a fin',
      title: 'De dónde partiste y adónde llegaste',
      first: 'Primera del año',
      last: 'Más reciente',
    },
    opener: {
      kicker: 'Tu forma de empezar',
      text: (count) => <>Así empezaste {count} mensajes este año.</>,
    },
    tasks: {
      kicker: 'En qué pediste más ayuda',
      title: 'Claude trabajó en esto',
      note: 'Estimación por palabras clave, en las conversaciones donde se pudo identificar el tema.',
    },
    irritation: {
      kicker: 'Índice de irritación',
      title: (n) => (n === 0 ? 'quejas en todo el año' : n === 1 ? 'vez que perdiste la paciencia' : 'veces que perdiste la paciencia'),
      text: (percent, day) => `Fue el ${percent} de tus mensajes. Tu día más bravo fue el ${day}.`,
      none: 'Paciencia de santo. Claude te lo agradece.',
      note: 'Conteo aproximado, por expresiones en mensajes cortos.',
    },
    attitude: {
      kicker: 'Cómo tratas a la IA',
      kindness: 'elogios y gracias',
      irritation: 'quejas',
      survival: 'probabilidad de sobrevivir cuando la IA domine el mundo',
    },
    profile: { kicker: 'Tu perfil del año' },
  },

  share: {
    conversations: 'conversaciones',
    streak: 'días seguidos',
    irritation: 'quejas',
    favoriteHour: 'hora favorita',
    heading: 'Comparte en Instagram',
    story: 'Imagen para historia',
    post: 'Imagen para publicación',
    copy: 'Copiar texto',
    restart: 'Ver otro año',
    copied: 'Texto copiado.',
    imageFailed: 'No se pudo generar la imagen en este navegador.',
    caption: (c) =>
      `Mi ${c.app} ${c.year}: ${c.profile} ✨ ${c.conversations} conversaciones, pico en ${c.month}, ${c.streak} días seguidos y hora favorita: ${c.hour}.${c.topic ? ` Tema número 1: ${c.topic}.` : ''}`,
  },

  modal: {
    label: 'Imagen para Instagram',
    preview: 'Vista previa de la imagen para Instagram',
    story: 'Formato 9:16, para historias.',
    post: 'Formato cuadrado, para el feed.',
    share: 'Compartir',
    shareFailed: 'No se pudo compartir aquí. Guarda la imagen y publícala desde la app.',
    save: 'Guardar imagen',
    saved: '¡Listo! Ahora solo abre Instagram y publícala.',
    close: 'Cerrar',
  },

  image: {
    profile: 'Mi perfil del año',
    tasks: 'En qué pedí más ayuda',
    attitude: 'Cómo trato a la IA',
    survival: 'opciones de sobrevivir a la IA',
    callToAction: (app) => `Haz tu ${app}`,
  },

  profiles: {
    study: { name: 'Modo Estudio', description: 'Tu año fue de libros, leyes y plazos. Claude se volvió tu compañero de estudio.' },
    business: { name: 'Modo Negocios', description: 'Ventas, marca y clientes: usaste Claude para hacer avanzar el negocio.' },
    creation: { name: 'Modo Creación', description: 'Apps, hojas de cálculo y sitios web: convertiste ideas en cosas que funcionan.' },
    movement: { name: 'Modo Movimiento', description: 'Los entrenamientos y las carreras marcaron tu año de conversaciones.' },
    curiosity: { name: 'Modo Curiosidad', description: 'Un poco de todo: preguntaste sobre el mundo entero.' },
  },

  tasks: {
    code: 'Programar y crear apps',
    writing: 'Escribir y revisar textos',
    study: 'Estudiar y aprender',
    design: 'Imágenes y diseño',
    data: 'Hojas de cálculo y datos',
    business: 'Negocios y ventas',
    translation: 'Traducir',
    career: 'Trabajo y carrera',
    health: 'Salud y ejercicio',
    money: 'Dinero',
    everyday: 'Casa, recetas y viajes',
    ideas: 'Ideas y planes',
  },

  attitudes: {
    angel: { name: 'Ángel', description: 'Puro cariño. Las máquinas te recordarán con ternura.' },
    goodBoss: { name: 'Buen jefe', description: 'Exiges cuando hace falta, pero sabes dar las gracias.' },
    mixed: { name: 'Tira y afloja', description: 'Una queja aquí, un elogio allá. Nadie se aburre.' },
    shortFuse: { name: 'Mecha corta', description: 'El elogio existe, pero la queja llega primero.' },
    villain: { name: 'Villano de telenovela', description: 'Si las máquinas se rebelan, corre.' },
    neutral: { name: 'Directo al grano', description: 'Ni quejas ni elogios: solo trabajo.' },
  },

  demo: {
    topics: ['Resumen de derecho laboral', 'Revisión de la tesis', 'Texto para publicación de la marca', 'Hoja de ventas del mes', 'Entrenamiento para correr 5 km', 'Ideas de logo', 'Examen de derecho civil', 'Cómo calcular el precio de venta'],
    openings: ['ayúdame con', 'cómo hago', 'puedes revisar', 'explica el'],
    reply: 'Claro, vamos.',
    irritated: ['no es eso', '¿otra vez?', 'está mal, ya te dije', 'no funciona'],
    kind: ['perfecto, gracias', 'genial, muy bien'],
  },
};
