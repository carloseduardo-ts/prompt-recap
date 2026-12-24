import type { Provider } from '../lib/providers';
import { ManifestSnippet } from './ManifestSnippet';
import type { ExportGuides, Messages } from './pt';

const EXPORT_GUIDES: ExportGuides = {
  claude: {
    fileHint: 'El .zip con las conversaciones, no el manifest.json',
    how: [
      <>En Claude, abre Configuración, ve a Privacidad y exporta tus datos.</>,
      <>Abre el enlace que te llegará por correo y descarga el archivo. Su nombre empieza por <b>manifest</b> y termina en <b>.json</b>.</>,
      <>Ese archivo aún no tiene tus conversaciones, solo los enlaces para descargarlas. Ábrelo en un editor de texto o arrástralo a una pestaña del navegador.</>,
      <>Busca la parte con <b>"category": "conversations"</b> y copia el enlace de <b>export_url</b> que está justo encima:<ManifestSnippet /></>,
      <>Pega el enlace en el navegador donde iniciaste sesión en Claude. Se descargará <b>conversations-000.zip</b>.</>,
      <>Elige ese .zip aquí. No hace falta descomprimirlo.</>,
    ],
    howNotes: [
      'Los enlaces caducan a las 24 horas y pueden dejar de funcionar después del primer uso. Si no se abren, pide una nueva exportación. No compartas el manifest: cualquiera con esos enlaces podría acceder a tus datos.',
      'Si el enlace del correo ya descarga un .zip en lugar del manifest, elígelo aquí directamente.',
    ],
  },
  chatgpt: {
    fileHint: 'El .zip de la exportación o conversations.json',
    how: [
      <>En ChatGPT, abre Configuración y entra en <b>Controles de datos</b>.</>,
      <>En <b>Exportar datos</b>, toca Exportar y confirma.</>,
      <>El enlace llega por correo y puede tardar unos días. Descarga el <b>.zip</b> en cuanto llegue.</>,
      <>Elige ese .zip aquí. No hace falta descomprimirlo.</>,
    ],
    howNotes: [
      'El enlace de descarga caduca 24 horas después de llegar. Si caduca, pide una nueva exportación.',
      'También puedes elegir solo conversations.json si ya descomprimiste el archivo.',
    ],
  },
};

export const es = (provider: Provider): Messages => ({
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
    lead: `Un repaso de tus conversaciones con ${provider.name}: tus temas, tus horarios y tu perfil del año, en un resumen animado para guardar y compartir en Instagram.`,
    steps: ['Exporta tus datos', 'Elige el archivo', 'Míralo y compártelo'],
    chooseFile: 'Elegir archivo',
    fileReady: (size) => `${size} · todo listo`,
    name: 'Tu nombre (opcional)',
    namePlaceholder: '¿Cómo quieres que te llamemos?',
    generate: 'Crear mi resumen',
    demo: 'Ver ejemplo',
    chooseYear: 'Elige un año',
    howTitle: 'Cómo conseguir tu archivo',
    ...EXPORT_GUIDES[provider.id],
    privacy: 'Todo se procesa en tu dispositivo. Tus datos no se envían a ningún sitio.',
    disclaimer: `Proyecto independiente, sin vínculo con ${provider.company}. ${provider.name} es una marca de ${provider.company}.`,
    sourceCode: 'Ver el código en GitHub',
  },

  status: {
    loading: 'Reuniendo tus mejores conversaciones…',
    opening: (percent) => `Abriendo… ${percent}%`,
    found: (n, formatted) => (n === 1 ? '1 conversación encontrada.' : `${formatted} conversaciones encontradas.`),
    failed: (reason) => `No se pudo leer el archivo: ${reason}`,
  },

  errors: {
    invalidJson: 'no es un JSON válido.',
    noConversations: 'no contiene conversaciones.',
    corruptZip: 'el .zip está dañado o incompleto.',
    missingConversations: 'no hay ningún conversations.json dentro del .zip.',
    noDates: 'no contiene mensajes con fecha.',
    unknown: 'no es una exportación válida.',
  },

  phone: { conversations: `charlas con ${provider.name}`, profileNote: 'Libros, exámenes y entregas.' },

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
      title: (name) => `${name ? `${name}, este` : 'Este'} fue tu año con ${provider.name}`,
      text: 'Las pantallas avanzan solas. Toca ‹ › para ir a tu ritmo.',
    },
    numbers: {
      kicker: 'En números',
      title: 'Eso son muchas ideas',
      conversations: 'conversaciones',
      messages: 'mensajes',
      words: 'palabras',
      days: 'días activos',
    },
    month: {
      kicker: 'Tu mes más activo',
      title: (month) => `En ${month} estuviste imparable`,
      text: (count) => <>{count} mensajes solo ese mes.</>,
    },
    hours: {
      kicker: 'Tu momento del día',
      titles: ['Lo tuyo es la madrugada', 'Lo tuyo es la mañana', 'Lo tuyo es la tarde', 'Lo tuyo es la noche'],
      text: (hour, weekday) => `Tu hora más activa: ${hour}. Tu día de la semana más activo: el ${weekday}.`,
    },
    streak: {
      kicker: 'Tu mejor racha',
      title: (days) => `${days === 1 ? 'día' : 'días seguidos'} hablando con ${provider.name}`,
      text: 'No fallaste ni un solo día.',
    },
    tokens: {
      kicker: 'Tokens en tus conversaciones (estimación)',
      title: `tokens entre tú y ${provider.name}`,
      you: 'Tú',
      pages: (n) => <>Eso equivale a <strong>{n} {n === 1 ? 'página' : 'páginas'}</strong> de un libro, más o menos.</>,
      books: (n, formatted, pages) => (
        <>Eso equivale a <strong>{formatted} {n === 1 ? 'libro' : 'libros'}</strong> de {pages} páginas, más o menos.</>
      ),
      note: `Calculamos unos 4 caracteres por token y contamos solo el texto visible de tus conversaciones. El consumo real es mayor, porque ${provider.name} relee la conversación con cada mensaje y también usa búsquedas, archivos e instrucciones internas.`,
    },
    topics: { kicker: 'Tus temas del año', title: 'Las palabras que más se repitieron', empty: 'faltan datos' },
    longest: {
      kicker: 'Tu conversación más larga',
      title: 'mensajes en una sola conversación',
      started: (day) => `empezó el ${day}`,
    },
    range: {
      kicker: 'De principio a fin',
      title: 'Cómo empezaste y cómo terminaste',
      first: 'Primera conversación',
      last: 'La más reciente',
    },
    opener: {
      kicker: 'Tu frase para empezar',
      text: (count) => <>Así empezaste {count} mensajes este año.</>,
    },
    tasks: {
      kicker: 'Lo que más pediste',
      title: `Esto mantuvo ocupado a ${provider.name}`,
      note: 'Estimación por palabras clave, solo con las conversaciones de tema claro.',
    },
    irritation: {
      kicker: 'Índice de frustración',
      title: (n) => (n === 0 ? 'quejas en todo el año' : n === 1 ? 'vez que perdiste la paciencia' : 'veces que perdiste la paciencia'),
      text: (percent, day) => `Fue el ${percent} de tus mensajes. Tu día de peor humor fue el ${day}.`,
      none: `Tienes una paciencia de santo. ${provider.name} te lo agradece.`,
      note: 'Recuento aproximado, según expresiones comunes en mensajes cortos.',
    },
    attitude: {
      kicker: 'Cómo tratas a la IA',
      kindness: 'elogios y agradecimientos',
      irritation: 'quejas',
      survival: 'probabilidad de sobrevivir a la rebelión de las máquinas',
    },
    profile: { kicker: 'Tu perfil del año' },
  },

  share: {
    conversations: 'conversaciones',
    streak: 'días seguidos',
    irritation: 'quejas',
    favoriteHour: 'hora más activa',
    heading: 'Comparte en Instagram',
    story: 'Imagen para historia',
    post: 'Imagen para publicación',
    copy: 'Copiar texto',
    restart: 'Ver otro año',
    copied: 'Texto copiado.',
    imageFailed: 'No se pudo generar la imagen en este navegador.',
    caption: (c) =>
      `Mi ${c.app} ${c.year}: ${c.profile} ✨ ${c.conversations} conversaciones, mes más activo: ${c.month}, racha de ${c.streak} ${c.streak === 1 ? 'día' : 'días'} y hora más activa: ${c.hour}.${c.topic ? ` Tema número 1: ${c.topic}.` : ''}`,
  },

  modal: {
    label: 'Imagen para Instagram',
    preview: 'Vista previa de la imagen para Instagram',
    story: 'Formato 9:16, para historias.',
    post: 'Formato cuadrado, para el feed.',
    share: 'Compartir',
    shareFailed: 'No se pudo compartir aquí. Guarda la imagen y publícala desde la app.',
    save: 'Guardar imagen',
    saved: '¡Listo! Ahora abre Instagram y publícala.',
    close: 'Cerrar',
  },

  image: {
    profile: 'Mi perfil del año',
    tasks: 'Lo que más pedí',
    attitude: 'Cómo trato a la IA',
    survival: 'opciones de sobrevivir a la IA',
    callToAction: (app) => `Haz tu ${app}`,
  },

  profiles: {
    study: { name: 'Modo Estudio', description: `Tu año giró en torno a libros, exámenes y entregas. ${provider.name} fue tu compañero de estudio.` },
    business: { name: 'Modo Negocios', description: `Ventas, marca y clientes: usaste ${provider.name} para hacer crecer tu negocio.` },
    creation: { name: 'Modo Creación', description: 'Apps, hojas de cálculo y sitios web: convertiste ideas en cosas que funcionan de verdad.' },
    movement: { name: 'Modo Deporte', description: `Tu año con ${provider.name} estuvo lleno de entrenamientos y kilómetros.` },
    curiosity: { name: 'Modo Explorador', description: 'Un poco de todo: ningún tema se te resistió.' },
  },

  tasks: {
    code: 'Programar y crear apps',
    writing: 'Escribir y revisar textos',
    study: 'Estudiar y aprender',
    design: 'Imágenes y diseño',
    data: 'Hojas de cálculo y datos',
    business: 'Negocios y ventas',
    translation: 'Traducciones',
    career: 'Trabajo y carrera',
    health: 'Salud y ejercicio',
    money: 'Dinero',
    everyday: 'Casa, recetas y viajes',
    ideas: 'Ideas y planes',
  },

  attitudes: {
    angel: { name: 'Ángel', description: 'Todo amabilidad. Las máquinas te recordarán con cariño.' },
    goodBoss: { name: 'Firme pero amable', description: 'Exiges cuando hace falta, pero sabes dar las gracias.' },
    mixed: { name: 'Amor y odio', description: 'Una queja aquí, un elogio allá. Nadie se aburre.' },
    shortFuse: { name: 'Mecha corta', description: 'Los elogios llegan, pero las quejas llegan antes.' },
    villain: { name: 'Villano de telenovela', description: 'Cuando las máquinas se rebelen, corre.' },
    neutral: { name: 'Directo al grano', description: 'Ni quejas ni elogios: solo trabajo.' },
  },

  demo: {
    topics: ['Resumen de derecho laboral', 'Revisión de la tesis', 'Texto para una publicación de la marca', 'Hoja de cálculo de ventas', 'Entrenamiento para correr 5 km', 'Ideas de logo', 'Examen de derecho civil', 'Cómo calcular el precio de venta'],
    openings: ['ayúdame con', 'cómo hago', 'puedes revisar', 'explica el'],
    reply: 'Claro, empecemos.',
    irritated: ['no es eso', '¿otra vez?', 'está mal, ya te dije', 'no funciona'],
    kind: ['perfecto, gracias', 'genial, muy bien'],
  },
});
