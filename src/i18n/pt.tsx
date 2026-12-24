import type { ReactNode } from 'react';
import type { Provider, ProviderId } from '../lib/providers';
import { ManifestSnippet } from './ManifestSnippet';

/** O que muda de um provedor para outro: como conseguir o arquivo. */
export type ExportGuides = Record<ProviderId, { fileHint: string; how: ReactNode[]; howNotes: string[] }>;

const EXPORT_GUIDES: ExportGuides = {
  claude: {
    fileHint: 'O .zip com as conversas, não o manifest.json',
    how: [
      <>No Claude, abra Configurações, procure a parte de Privacidade e toque em exportar dados.</>,
      <>Abra o link que chega por e-mail e baixe o arquivo. O nome dele começa com <b>manifest</b> e termina em <b>.json</b>.</>,
      <>Esse arquivo ainda não tem as suas conversas, só os links para baixá-las. Abra-o num editor de texto ou arraste-o para uma aba do navegador.</>,
      <>Procure o trecho com <b>"category": "conversations"</b> e copie o endereço de <b>export_url</b> que está logo acima:<ManifestSnippet /></>,
      <>Cole o endereço no navegador em que você entrou no Claude. Ele baixa o <b>conversations-000.zip</b>.</>,
      <>Escolha esse .zip aqui, sem descompactar.</>,
    ],
    howNotes: [
      'Os links valem por 24 horas e podem parar de funcionar depois do primeiro uso. Se não abrirem, peça uma nova exportação. Não compartilhe o manifest: os links levam aos seus dados.',
      'Se o e-mail já trouxer um .zip em vez do manifest, é só escolher ele aqui.',
    ],
  },
  chatgpt: {
    fileHint: 'O .zip da exportação ou o conversations.json',
    how: [
      <>No ChatGPT, abra Configurações e entre em <b>Controles de dados</b>.</>,
      <>Em <b>Exportar dados</b>, toque em Exportar e confirme.</>,
      <>O link chega por e-mail e pode levar alguns dias. Baixe o <b>.zip</b> assim que chegar.</>,
      <>Escolha esse .zip aqui, sem descompactar.</>,
    ],
    howNotes: [
      'O link de download expira 24 horas depois de chegar. Se passar do prazo, peça uma nova exportação.',
      'Também dá para escolher só o conversations.json, se você já tiver descompactado o .zip.',
    ],
  },
};

/** Textos em português. É o modelo dos demais idiomas: o tipo Messages sai daqui. */
export const pt = (provider: Provider) => ({
  locale: 'pt-BR',
  documentTitle: 'Prompt Recap: seu ano em prompts',
  language: 'Idioma',
  months: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  weekdays: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
  /** Quatro períodos de 6 horas, a partir da meia-noite. */
  periods: ['Madrugada', 'Manhã', 'Tarde', 'Noite'],
  hour: (h: number) => `${h}h`,
  untitled: 'Conversa sem título',
  sample: 'Dados de exemplo',

  start: {
    edition: (year: number) => `edição ${year}`,
    title: 'Seu ano em prompts, tela por tela',
    lead: `Uma retrospectiva das suas conversas com o ${provider.name}: temas, horários e o seu perfil do ano, num resumo animado para guardar e postar no Instagram.`,
    steps: ['Exporte os dados', 'Escolha o arquivo', 'Assista e poste'],
    chooseFile: 'Escolher arquivo',
    fileReady: (size: string) => `${size} · pronto para gerar`,
    name: 'Seu nome (opcional)',
    namePlaceholder: 'Como quer aparecer na abertura',
    generate: 'Gerar retrospectiva',
    demo: 'Ver exemplo',
    chooseYear: 'Escolha o ano',
    howTitle: 'Como pegar o arquivo',
    ...EXPORT_GUIDES[provider.id],
    privacy: 'Tudo é calculado no seu aparelho. Nada é enviado.',
    disclaimer: `Projeto independente, sem vínculo com a ${provider.company}. ${provider.name} é uma marca da ${provider.company}.`,
    sourceCode: 'Código no GitHub',
  },

  status: {
    loading: 'Juntando suas melhores conversas…',
    opening: (percent: number) => `Abrindo… ${percent}%`,
    found: (n: number, formatted: string) => (n === 1 ? '1 conversa encontrada.' : `${formatted} conversas encontradas.`),
    failed: (reason: string) => `Não consegui ler: ${reason}`,
  },

  errors: {
    invalidJson: 'o arquivo não é um JSON válido.',
    noConversations: 'o arquivo não tem conversas.',
    corruptZip: 'o .zip está corrompido ou incompleto.',
    missingConversations: 'não achei o conversations.json dentro do .zip.',
    noDates: 'não encontrei mensagens com data nesse arquivo.',
    unknown: 'arquivo inválido.',
  },

  phone: { conversations: 'conversas trocadas', profileNote: 'Livros, leis e prazos.' },

  deck: {
    label: 'Retrospectiva',
    close: 'Sair',
    previous: 'Anterior',
    next: 'Próxima',
    play: 'Reproduzir',
    pause: 'Pausar',
    speed: (speed: string) => `Velocidade: ${speed}`,
    changeSpeed: 'Mudar velocidade',
  },

  slides: {
    opening: {
      title: (name: string) => `${name ? `${name}, este` : 'Este'} foi o seu ano com o ${provider.name}`,
      text: 'As telas avançam sozinhas. Toque em ‹ › para ir no seu ritmo.',
    },
    numbers: {
      kicker: 'Em números',
      title: 'Foram muitas ideias trocadas',
      conversations: 'conversas',
      messages: 'mensagens',
      words: 'palavras',
      days: 'dias com conversa',
    },
    month: {
      kicker: 'Seu mês mais ativo',
      title: (month: string) => `${month} foi o seu pico`,
      text: (count: ReactNode): ReactNode => <>{count} mensagens só nesse mês.</>,
    },
    hours: {
      kicker: 'Quando você aparece',
      /** Na mesma ordem de periods. */
      titles: ['Você é da madrugada', 'Você é da manhã', 'Você é da tarde', 'Você é da noite'],
      text: (hour: string, weekday: string) =>
        `O horário campeão foi ${hour}, e ${weekday} foi o dia da semana com mais mensagens.`,
    },
    streak: {
      kicker: 'Sequência recorde',
      title: (days: number) => `${days === 1 ? 'dia' : 'dias seguidos'} conversando com o ${provider.name}`,
      text: 'Sem pular um dia sequer.',
    },
    tokens: {
      kicker: 'Tokens nas suas conversas (estimativa)',
      title: `tokens de texto trocados com o ${provider.name}`,
      you: 'Você',
      pages: (n: number): ReactNode =>
        n === 1 ? <>Isso dá cerca de <strong>1 página</strong> de livro.</> : <>Isso dá umas <strong>{n} páginas</strong> de livro.</>,
      books: (n: number, formatted: string, pages: number): ReactNode =>
        n === 1
          ? <>Isso dá cerca de <strong>1 livro</strong> de {pages} páginas.</>
          : <>Isso dá uns <strong>{formatted} livros</strong> de {pages} páginas.</>,
      note: `Conta feita com cerca de 4 caracteres por token, só com o texto que aparece nas conversas. O gasto real é maior, porque o ${provider.name} relê a conversa a cada mensagem e também usa buscas, arquivos e instruções internas.`,
    },
    topics: { kicker: 'Temas do ano', title: 'As palavras que mais apareceram', empty: 'sem dados' },
    longest: {
      kicker: 'A conversa mais longa',
      title: 'mensagens numa conversa só',
      started: (day: string) => `começou em ${day}`,
    },
    range: {
      kicker: 'Do começo ao fim',
      title: 'De onde você veio e para onde foi',
      first: 'Primeira do ano',
      last: 'Mais recente',
    },
    opener: {
      kicker: 'Seu jeito de começar',
      text: (count: ReactNode): ReactNode => <>Foi assim que você abriu {count} mensagens este ano.</>,
    },
    tasks: {
      kicker: 'No que você mais pediu ajuda',
      title: `O ${provider.name} trabalhou nisso`,
      note: 'Estimativa por palavras-chave, nas conversas em que deu para identificar o assunto.',
    },
    irritation: {
      kicker: 'Índice de irritação',
      title: (n: number): string => (n === 0 ? 'broncas no ano inteiro' : n === 1 ? 'vez em que você perdeu a paciência' : 'vezes em que você perdeu a paciência'),
      text: (percent: string, day: string) => `Foram ${percent} das suas mensagens. O dia mais bravo foi ${day}.`,
      none: `Paciência de santo. O ${provider.name} agradece.`,
      note: 'Contagem aproximada, por expressões em mensagens curtas.',
    },
    attitude: {
      kicker: 'Como você trata a IA',
      kindness: 'elogios e obrigados',
      irritation: 'broncas',
      survival: 'chance de sobreviver quando a IA dominar o mundo',
    },
    profile: { kicker: 'Seu perfil do ano' },
  },

  share: {
    conversations: 'conversas',
    streak: 'dias seguidos',
    irritation: 'broncas',
    favoriteHour: 'horário favorito',
    heading: 'Compartilhe no Instagram',
    story: 'Imagem para story',
    post: 'Imagem para post',
    copy: 'Copiar legenda',
    restart: 'Ver outro ano',
    copied: 'Legenda copiada.',
    imageFailed: 'Não deu para gerar a imagem neste navegador.',
    caption: (c: Caption) =>
      `Meu ${c.app} ${c.year}: ${c.profile} ✨ ${c.conversations} conversas, pico em ${c.month}, ${c.streak} dias seguidos e horário favorito às ${c.hour}.${c.topic ? ` Tema número 1: ${c.topic}.` : ''}`,
  },

  modal: {
    label: 'Imagem para o Instagram',
    preview: 'Prévia da imagem para o Instagram',
    story: 'Formato 9:16, para os stories.',
    post: 'Formato quadrado, para o feed.',
    share: 'Compartilhar',
    shareFailed: 'Não deu para compartilhar aqui. Salve a imagem e poste pelo app.',
    save: 'Salvar imagem',
    saved: 'Pronto! Agora é só abrir o Instagram e postar.',
    close: 'Fechar',
  },

  image: {
    profile: 'Meu perfil do ano',
    tasks: 'No que mais pedi ajuda',
    attitude: 'Como eu trato a IA',
    survival: 'chance de sobreviver à IA',
    callToAction: (app: string) => `Faça o seu ${app}`,
  },

  profiles: {
    study: { name: 'Modo Estudo', description: `Seu ano foi de livros, leis e prazos. O ${provider.name} virou parceiro de estudo.` },
    business: { name: 'Modo Negócios', description: `Vendas, marca e clientes: você usou o ${provider.name} para fazer o negócio andar.` },
    creation: { name: 'Modo Criação', description: 'Apps, planilhas e sites: você transformou ideia em coisa funcionando.' },
    movement: { name: 'Modo Movimento', description: 'Treinos e corridas marcaram o seu ano de conversas.' },
    curiosity: { name: 'Modo Curiosidade', description: 'Um pouco de tudo: você perguntou sobre o mundo inteiro.' },
  },

  tasks: {
    code: 'Programar e criar apps',
    writing: 'Escrever e revisar textos',
    study: 'Estudar e aprender',
    design: 'Imagens e design',
    data: 'Planilhas e dados',
    business: 'Negócios e vendas',
    translation: 'Traduzir',
    career: 'Trabalho e carreira',
    health: 'Saúde e treino',
    money: 'Dinheiro',
    everyday: 'Casa, receitas e viagens',
    ideas: 'Ideias e planos',
  },

  attitudes: {
    angel: { name: 'Anjo', description: 'Só carinho. As máquinas vão lembrar de você com ternura.' },
    goodBoss: { name: 'Chefe gente boa', description: 'Cobra quando precisa, mas sabe agradecer.' },
    mixed: { name: 'Morde e assopra', description: 'Uma bronca aqui, um elogio ali. Ninguém fica entediado.' },
    shortFuse: { name: 'Pavio curto', description: 'O elogio existe, mas a bronca chega primeiro.' },
    villain: { name: 'Vilão de novela', description: 'Se as máquinas se rebelarem, corra.' },
    neutral: { name: 'Direto ao ponto', description: 'Nem bronca, nem elogio: só trabalho.' },
  },

  demo: {
    topics: ['Resumo de direito do trabalho', 'Revisão do TCC', 'Legenda para post da marca', 'Planilha de vendas do mês', 'Treino de corrida de 5 km', 'Ideias de logo', 'Prova de processo civil', 'Como calcular preço de venda'],
    openings: ['me ajuda a', 'como faço', 'pode revisar', 'explica o'],
    reply: 'Claro, vamos lá.',
    irritated: ['não é isso', 'de novo?', 'tá errado, eu disse outra coisa', 'não funcionou de novo'],
    kind: ['perfeito, obrigado', 'ficou ótimo, valeu'],
  },
});

export type Messages = ReturnType<typeof pt>;

interface Caption {
  app: string;
  year: number;
  profile: string;
  conversations: string;
  month: string;
  streak: number;
  hour: string;
  topic?: string;
}
