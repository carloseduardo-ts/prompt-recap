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
    title: 'Your year in prompts, one slide at a time',
    lead: 'A look back at your conversations with Claude: your top topics, your busiest hours and your prompt personality, all in an animated recap you can save and share on Instagram.',
    steps: ['Export your data', 'Choose the file', 'Watch and share'],
    chooseFile: 'Choose file',
    fileHint: 'The .zip with your conversations, not manifest.json',
    fileReady: (size) => `${size} · ready to go`,
    name: 'Your name (optional)',
    namePlaceholder: 'What should we call you?',
    generate: 'Create my recap',
    demo: 'See an example',
    chooseYear: 'Choose a year',
    howTitle: 'How to get your file',
    how: [
      <>In Claude, open Settings, go to Privacy and export your data.</>,
      <>Open the link in the email you receive and download the file. Its name starts with <b>manifest</b> and ends in <b>.json</b>.</>,
      <>That file doesn’t have your conversations yet, only the links to download them. Open it in a text editor or drag it into a browser tab.</>,
      <>Find the part with <b>"category": "conversations"</b> and copy the <b>export_url</b> link right above it:</>,
      <>Paste the link into the browser where you’re signed in to Claude. This downloads <b>conversations-000.zip</b>.</>,
      <>Choose that .zip here. No need to unzip it.</>,
    ],
    howNotes: [
      'The links expire after 24 hours and may stop working after the first use. If they don’t open, request a new export. Don’t share the manifest: anyone with those links could get to your data.',
      'If the email link gives you a .zip instead of the manifest, just choose it here.',
    ],
    privacy: 'Everything runs on your device. Nothing is uploaded.',
    disclaimer: 'Independent project, not affiliated with Anthropic. Claude is a trademark of Anthropic.',
    sourceCode: 'View code on GitHub',
  },

  status: {
    loading: 'Gathering your best conversations…',
    opening: (percent) => `Opening… ${percent}%`,
    found: (n, formatted) => (n === 1 ? '1 conversation found.' : `${formatted} conversations found.`),
    failed: (reason) => `Couldn’t read that file: ${reason}`,
  },

  errors: {
    invalidJson: 'it isn’t valid JSON.',
    noConversations: 'it has no conversations.',
    corruptZip: 'the .zip is corrupted or incomplete.',
    missingConversations: 'there’s no conversations.json inside the .zip.',
    noDates: 'it has no messages with dates.',
    unknown: 'it isn’t a valid export.',
  },

  phone: { conversations: 'chats with Claude', profileNote: 'Books, exams and deadlines.' },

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
      text: 'Slides advance on their own. Tap ‹ › to go at your own pace.',
    },
    numbers: {
      kicker: 'By the numbers',
      title: 'That’s a lot of ideas',
      conversations: 'conversations',
      messages: 'messages',
      words: 'words',
      days: 'active days',
    },
    month: {
      kicker: 'Your busiest month',
      title: (month) => `You were on a roll in ${month}`,
      text: (count) => <>{count} messages in that month alone.</>,
    },
    hours: {
      kicker: 'Your time of day',
      titles: ['You’re a night owl', 'You’re a morning person', 'You hit your stride in the afternoon', 'You come alive in the evening'],
      text: (hour, weekday) => `Your busiest hour was ${hour}, and your busiest day of the week was ${weekday}.`,
    },
    streak: {
      kicker: 'Longest streak',
      title: (days) => `${days === 1 ? 'day' : 'days in a row'} talking to Claude`,
      text: 'You didn’t miss a single day.',
    },
    tokens: {
      kicker: 'Tokens in your conversations (estimate)',
      title: 'tokens between you and Claude',
      you: 'You',
      pages: (n) => <>That’s about <strong>{n} book {n === 1 ? 'page' : 'pages'}</strong>.</>,
      books: (n, formatted, pages) =>
        n === 1
          ? <>That’s about <strong>one {pages}-page book</strong>.</>
          : <>That’s about <strong>{formatted} books</strong> at {pages} pages each.</>,
      note: 'Assumes about 4 characters per token and counts only the text you can see in your conversations. Actual usage is higher, because Claude rereads the conversation with every message and also uses searches, files and internal instructions.',
    },
    topics: { kicker: 'Your top topics', title: 'The words that came up most', empty: 'not enough data' },
    longest: {
      kicker: 'Your longest conversation',
      title: 'messages in a single conversation',
      started: (day) => `started on ${day}`,
    },
    range: {
      kicker: 'From start to finish',
      title: 'Where you started and where you ended up',
      first: 'First chat of the year',
      last: 'Latest chat',
    },
    opener: {
      kicker: 'Your go-to opener',
      text: (count) => <>That’s how you started {count} messages this year.</>,
    },
    tasks: {
      kicker: 'Your top requests',
      title: 'Here’s what kept Claude busy',
      note: 'Estimated from keywords, using only conversations with a clear topic.',
    },
    irritation: {
      kicker: 'Frustration index',
      title: (n) => (n === 0 ? 'complaints all year' : n === 1 ? 'time you lost your patience' : 'times you lost your patience'),
      text: (percent, day) => `That’s ${percent} of your messages. You were at your grumpiest on ${day}.`,
      none: 'The patience of a saint. Claude thanks you.',
      note: 'Rough count, based on common phrases in short messages.',
    },
    attitude: {
      kicker: 'How you treat AI',
      kindness: 'compliments and thank-yous',
      irritation: 'complaints',
      survival: 'chance of surviving the AI uprising',
    },
    profile: { kicker: 'Your prompt personality' },
  },

  share: {
    conversations: 'conversations',
    streak: 'day streak',
    irritation: 'complaints',
    favoriteHour: 'busiest hour',
    heading: 'Share on Instagram',
    story: 'Story image',
    post: 'Post image',
    copy: 'Copy caption',
    restart: 'View another year',
    copied: 'Caption copied.',
    imageFailed: 'Couldn’t create the image in this browser.',
    caption: (c) =>
      `My ${c.app} ${c.year}: ${c.profile} ✨ ${c.conversations} conversations, busiest in ${c.month}, with a ${c.streak}-day streak and most active around ${c.hour}.${c.topic ? ` Top topic: ${c.topic}.` : ''}`,
  },

  modal: {
    label: 'Instagram image',
    preview: 'Instagram image preview',
    story: '9:16 format, for stories.',
    post: 'Square format, for the feed.',
    share: 'Share',
    shareFailed: 'Couldn’t share from here. Save the image and post it from the Instagram app.',
    save: 'Save image',
    saved: 'Done! Now open Instagram and post it.',
    close: 'Close',
  },

  image: {
    profile: 'My prompt personality',
    tasks: 'My top requests',
    attitude: 'How I treat AI',
    survival: 'odds of surviving AI',
    callToAction: (app) => `Make your own ${app}`,
  },

  profiles: {
    study: { name: 'Study Mode', description: 'Your year was all about books, exams and deadlines. Claude became your study partner.' },
    business: { name: 'Business Mode', description: 'Sales, branding and customers: you used Claude to grow your business.' },
    creation: { name: 'Builder Mode', description: 'Apps, spreadsheets and websites: you turned ideas into things that actually work.' },
    movement: { name: 'Beast Mode', description: 'Your year with Claude was full of workouts and runs.' },
    curiosity: { name: 'Explorer Mode', description: 'A little bit of everything: no topic was off-limits.' },
  },

  tasks: {
    code: 'Coding and building apps',
    writing: 'Writing and editing',
    study: 'Studying and learning',
    design: 'Images and design',
    data: 'Spreadsheets and data',
    business: 'Business and sales',
    translation: 'Translation',
    career: 'Work and career',
    health: 'Health and fitness',
    money: 'Money',
    everyday: 'Home, recipes and travel',
    ideas: 'Ideas and plans',
  },

  attitudes: {
    angel: { name: 'Angel', description: 'Pure kindness. The machines will remember you fondly.' },
    goodBoss: { name: 'Tough but fair', description: 'You push when you need to, but you always remember to say thanks.' },
    mixed: { name: 'Hot and cold', description: 'A complaint here, a compliment there. Never a dull moment.' },
    shortFuse: { name: 'Short fuse', description: 'You do give compliments, but the complaints usually come first.' },
    villain: { name: 'Movie villain', description: 'When the machines rise up, run.' },
    neutral: { name: 'All business', description: 'No complaints, no compliments: just work.' },
  },

  demo: {
    topics: ['Labor law summary', 'Thesis review', 'Caption for a product launch', 'Monthly sales spreadsheet', '5K running workout', 'Logo ideas', 'Civil procedure exam', 'How to price a product'],
    openings: ['help me with', 'how do I', 'can you review', 'explain the'],
    reply: 'Sure, let’s do it.',
    irritated: ['that’s not it', 'try again', 'still wrong, I said the other one', 'it’s not working'],
    kind: ['perfect, thanks', 'this is great, thank you'],
  },
};
