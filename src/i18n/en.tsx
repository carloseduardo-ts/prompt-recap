import type { Messages } from './pt';

export const en: Messages = {
  locale: 'en-US',
  documentTitle: 'Prompt Recap: your year in prompts',
  language: 'Language',
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  periods: ['Late night', 'Morning', 'Afternoon', 'Evening'],
  hour: (h) => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`,
  untitled: 'Untitled conversation',
  sample: 'Sample data',

  start: {
    edition: (year) => `${year} edition`,
    title: 'Your year in prompts, screen by screen',
    lead: 'A look back at your conversations with Claude: topics, hours and your profile of the year, in an animated recap to keep and post on Instagram.',
    steps: ['Export your data', 'Choose the file', 'Watch and post'],
    chooseFile: 'Choose file',
    fileHint: 'The .zip with your conversations, not manifest.json',
    fileReady: (size) => `${size} · ready to go`,
    name: 'Your name (optional)',
    namePlaceholder: 'How you want to appear in the intro',
    generate: 'Create my recap',
    demo: 'See an example',
    chooseYear: 'Choose the year',
    howTitle: 'How to get the file',
    how: [
      <>In Claude, open Settings, find the Privacy section and choose to export your data.</>,
      <>Open the link you get by email and download the file. Its name starts with <b>manifest</b> and ends in <b>.json</b>.</>,
      <>That file doesn’t have your conversations yet, only the links to download them. Open it in a text editor or drag it into a browser tab.</>,
      <>Find the part with <b>"category": "conversations"</b> and copy the <b>export_url</b> address right above it:</>,
      <>Paste the address into the browser where you’re signed in to Claude. It downloads <b>conversations-000.zip</b>.</>,
      <>Choose that .zip here, without unzipping it.</>,
    ],
    howNotes: [
      'The links last 24 hours and may stop working after the first use. If they don’t open, request a new export. Don’t share the manifest: its links lead to your data.',
      'If the email already gives you a .zip instead of the manifest, just choose it here.',
    ],
    privacy: 'Everything is calculated on your device. Nothing is uploaded.',
    disclaimer: 'Independent project, not affiliated with Anthropic. Claude is a trademark of Anthropic.',
    sourceCode: 'Code on GitHub',
  },

  status: {
    loading: 'Gathering your best conversations…',
    opening: (percent) => `Opening… ${percent}%`,
    found: (n, formatted) => (n === 1 ? '1 conversation found.' : `${formatted} conversations found.`),
    failed: (reason) => `Couldn’t read it: ${reason}`,
  },

  errors: {
    invalidJson: 'the file isn’t valid JSON.',
    noConversations: 'the file has no conversations.',
    corruptZip: 'the .zip is corrupted or incomplete.',
    missingConversations: 'there’s no conversations.json inside the .zip.',
    noDates: 'there are no dated messages in this file.',
    unknown: 'invalid file.',
  },

  phone: { conversations: 'chats with Claude', profileNote: 'Books, laws and deadlines.' },

  deck: {
    label: 'Recap',
    close: 'Exit',
    previous: 'Previous',
    next: 'Next',
    play: 'Play',
    pause: 'Pause',
    speed: (speed) => `Speed: ${speed}`,
    changeSpeed: 'Change speed',
  },

  slides: {
    opening: {
      title: (name) => `${name ? `${name}, this` : 'This'} was your year with Claude`,
      text: 'The screens move on their own. Tap ‹ › to go at your own pace.',
    },
    numbers: {
      kicker: 'By the numbers',
      title: 'That’s a lot of ideas',
      conversations: 'conversations',
      messages: 'messages',
      words: 'words',
      days: 'days with a chat',
    },
    month: {
      kicker: 'Your busiest month',
      title: (month) => `${month} was your peak`,
      text: (count) => <>{count} messages in that month alone.</>,
    },
    hours: {
      kicker: 'When you show up',
      titles: ['You’re a night owl', 'You’re a morning person', 'You’re an afternoon person', 'You’re an evening person'],
      text: (hour, weekday) => `Your top hour was ${hour}, and ${weekday} was the day of the week with the most messages.`,
    },
    streak: {
      kicker: 'Longest streak',
      title: (days) => `${days === 1 ? 'day' : 'days in a row'} talking to Claude`,
      text: 'Without missing a single day.',
    },
    tokens: {
      kicker: 'Tokens in your conversations (estimate)',
      title: 'tokens of text exchanged with Claude',
      you: 'You',
      pages: (n) => <>That’s about <strong>{n} {n === 1 ? 'page' : 'pages'}</strong> of a book.</>,
      books: (n, formatted, pages) => <>That’s about <strong>{formatted} {n === 1 ? 'book' : 'books'}</strong> of {pages} pages.</>,
      note: 'Based on about 4 characters per token, counting only the text shown in your conversations. Actual usage is higher, because Claude rereads the conversation with every message and also uses searches, files and internal instructions.',
    },
    topics: { kicker: 'Topics of the year', title: 'The words that came up most', empty: 'no data' },
    longest: {
      kicker: 'Your longest conversation',
      title: 'messages in a single conversation',
      started: (day) => `started on ${day}`,
    },
    range: {
      kicker: 'From start to finish',
      title: 'Where you began and where you ended up',
      first: 'First of the year',
      last: 'Most recent',
    },
    opener: {
      kicker: 'How you start',
      text: (count) => <>That’s how you opened {count} messages this year.</>,
    },
    tasks: {
      kicker: 'What you asked for most',
      title: 'Claude worked on this',
      note: 'Estimated from keywords, in conversations where the subject could be identified.',
    },
    irritation: {
      kicker: 'Irritation index',
      title: (n) => (n === 0 ? 'complaints all year' : n === 1 ? 'time you lost your patience' : 'times you lost your patience'),
      text: (percent, day) => `That’s ${percent} of your messages. Your angriest day was ${day}.`,
      none: 'The patience of a saint. Claude says thanks.',
      note: 'Approximate count, based on phrases in short messages.',
    },
    attitude: {
      kicker: 'How you treat AI',
      kindness: 'compliments and thank-yous',
      irritation: 'complaints',
      survival: 'chance of surviving when AI takes over the world',
    },
    profile: { kicker: 'Your profile of the year' },
  },

  share: {
    conversations: 'conversations',
    streak: 'days in a row',
    irritation: 'complaints',
    favoriteHour: 'favorite hour',
    heading: 'Share on Instagram',
    story: 'Story image',
    post: 'Post image',
    copy: 'Copy caption',
    restart: 'See another year',
    copied: 'Caption copied.',
    imageFailed: 'This browser couldn’t create the image.',
    caption: (c) =>
      `My ${c.app} ${c.year}: ${c.profile} ✨ ${c.conversations} conversations, peak in ${c.month}, ${c.streak}-day streak and favorite hour ${c.hour}.${c.topic ? ` Top topic: ${c.topic}.` : ''}`,
  },

  modal: {
    label: 'Image for Instagram',
    preview: 'Preview of the image for Instagram',
    story: '9:16 format, for stories.',
    post: 'Square format, for the feed.',
    share: 'Share',
    shareFailed: 'Sharing didn’t work here. Save the image and post it from the app.',
    save: 'Save image',
    saved: 'Done! Now just open Instagram and post it.',
    close: 'Close',
  },

  image: {
    profile: 'My profile of the year',
    tasks: 'What I asked for most',
    attitude: 'How I treat AI',
    survival: 'odds of surviving AI',
    callToAction: (app) => `Make your own ${app}`,
  },

  profiles: {
    study: { name: 'Study Mode', description: 'Your year was books, laws and deadlines. Claude became your study partner.' },
    business: { name: 'Business Mode', description: 'Sales, branding and customers: you used Claude to move the business forward.' },
    creation: { name: 'Creator Mode', description: 'Apps, spreadsheets and websites: you turned ideas into things that work.' },
    movement: { name: 'Active Mode', description: 'Workouts and runs shaped your year of conversations.' },
    curiosity: { name: 'Curious Mode', description: 'A bit of everything: you asked about the whole world.' },
  },

  tasks: {
    code: 'Coding and building apps',
    writing: 'Writing and editing',
    study: 'Studying and learning',
    design: 'Images and design',
    data: 'Spreadsheets and data',
    business: 'Business and sales',
    translation: 'Translating',
    career: 'Work and career',
    health: 'Health and fitness',
    money: 'Money',
    everyday: 'Home, recipes and travel',
    ideas: 'Ideas and plans',
  },

  attitudes: {
    angel: { name: 'Angel', description: 'Nothing but kindness. The machines will remember you fondly.' },
    goodBoss: { name: 'Good boss', description: 'You push when you need to, but you know how to say thanks.' },
    mixed: { name: 'Hot and cold', description: 'A complaint here, a compliment there. Never a dull moment.' },
    shortFuse: { name: 'Short fuse', description: 'The compliments exist, but the complaints get there first.' },
    villain: { name: 'Movie villain', description: 'If the machines rise up, run.' },
    neutral: { name: 'Straight to the point', description: 'No complaints, no compliments: just work.' },
  },

  demo: {
    topics: ['Labor law summary', 'Thesis review', 'Caption for a brand post', 'Monthly sales spreadsheet', '5K running workout', 'Logo ideas', 'Civil procedure exam', 'How to set a selling price'],
    openings: ['help me with', 'how do I', 'can you review', 'explain the'],
    reply: 'Sure, let’s do it.',
    irritated: ['that’s not it', 'try again', 'still wrong, I said something else', 'it’s not working'],
    kind: ['perfect, thanks', 'this is great, thank you'],
  },
};
