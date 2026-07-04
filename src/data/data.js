/**
 * ============================================================
 *  💙  data.js — YOUR SINGLE SOURCE OF TRUTH  💙
 * ============================================================
 *  Edit ONLY this file to personalize the entire website.
 *  Every name, date, photo path, letter and message lives here.
 *
 *  📷  PHOTOS:  drop your images into the  public/photos/  folder,
 *      then reference them below, e.g.  "/photos/us1.jpg"
 *      (leading slash, NO "src/assets" — this is what works when hosted).
 *      Any empty path simply shows a pretty gradient card.
 *
 *  🎵  MUSIC:   drop an .mp3 into  public/photos/  and set  music.src
 * ============================================================
 */

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const couple = {
  her: 'Aarchaeeee',
  him: 'Abhijith',
  // The day your story officially began (YYYY-MM-DD).
  anniversaryDate: '2025-07-05',
  tagline: 'One year. Countless memories. A lifetime to go.',
}

/* -------------------------------------------------------------
 *  HERO
 * ----------------------------------------------------------- */
export const hero = {
  heading: `Happy First Anniversary, ${couple.her}`,
  subtitle:
    'One year ago I met someone who unknowingly became my favorite person. Thank you for making every ordinary day feel extraordinary.',
}

/* -------------------------------------------------------------
 *  OUR STORY — TIMELINE
 *  Add / remove milestones freely. `photo` is optional.
 * ----------------------------------------------------------- */
export const timeline = [
  {
    title: 'We Met',
    date: 'July 2025',
    description:
      'The day the universe quietly rearranged itself. I didn’t know it yet, but everything good was about to begin.',
    photo: publicAsset('photos/1.jpg'),
  },
  {
    title: 'First Chat',
    date: 'July 2025',
    description:
      'Hours felt like minutes. I remember smiling at my phone like a fool and not caring who saw.',
    photo: publicAsset('photos/13.jpg'),
  },
  {
    title: 'First Date',
    date: 'July 2025',
    description:
      'Nervous hands, endless laughter, and a moment I replay whenever I need to feel warm.',
    photo: publicAsset('photos/14.jpg'),
  },
  {
    title: 'Favorite Memory',
    date: 'July 2025',
    description:
      'An ordinary evening that somehow became one of the best of my life — just us, being us.',
    photo: publicAsset('photos/15.jpg'),
  },
  {
    title: 'Our Adventure',
    date: 'February 2026',
    description:
      'New places, wrong turns, shared snacks, and the discovery that I’d go anywhere as long as it’s with you.',
    photo: publicAsset('photos/16.jpg'),
  },
  {
    title: 'Inside Joke',
    date: '',
    description:
      'The one line only we understand. It still makes you laugh, and your laugh is still my favorite sound.',
    photo: publicAsset('photos/17.jpg'),
  },
  {
    title: 'Best Day Together',
    date: 'February 2026',
    description:
      'A day so perfect I kept trying to memorize it — the light, the words, the feeling of home.',
    photo: publicAsset('photos/18.jpg'),
  },
  // {
  //   title: 'First Anniversary',
  //   date: 'July 2025',
  //   description:
  //     'One year of you. The first of so, so many. Thank you for choosing me, every single day.',
  //   photo: '',
  // },
]

/* -------------------------------------------------------------
 *  MEMORIES GALLERY — 20 editable image slots
 *  Fill `src` to show your photo; leave "" for a pretty placeholder.
 * ----------------------------------------------------------- */
export const gallery = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  src: publicAsset(`photos/m (${i + 1}).jpg`),
  caption: `Memory #${i + 1}`,
}))

/* -------------------------------------------------------------
 *  REASONS I LOVE YOU — 15 flip cards
 * ----------------------------------------------------------- */
export const reasons = [
  { front: 'Your Smile', back: 'It rearranges my entire day into something brighter.' },
  { front: 'Your Kindness', back: 'You’re gentle with the world in a way that makes me want to be better.' },
  { front: 'Your Laugh', back: 'My favorite song — I’d listen to it on repeat forever.' },
  { front: 'Your Eyes', back: 'I get lost in them and never want to find my way back.' },
  { front: 'Your Heart', back: 'The safest place I’ve ever known.' },
  { front: 'Your Mind', back: 'The way you think about the world makes me fall harder every day.' },
  { front: 'Your Support', back: 'You believe in me even on the days I forget how to.' },
  { front: 'Your Voice', back: 'Even “hello” from you feels like coming home.' },
  { front: 'Your Patience', back: 'You love me through my chaos, and I’ll never take that for granted.' },
  { front: 'Your Passion', back: 'The way you light up about the things you love is breathtaking.' },
  { front: 'Your Hugs', back: 'The exact place where all my worries go quiet.' },
  { front: 'Your Honesty', back: 'You keep me grounded and I trust you with everything.' },
  { front: 'Your Curiosity', back: 'Every day with you feels like a new little adventure.' },
  { front: 'Your Strength', back: 'You’re softer and stronger than anyone I’ve ever met.' },
  { front: 'Just… You', back: 'There’s no formula. It’s simply you, and that’s everything.' },
]

/* -------------------------------------------------------------
 *  LOVE LETTER
 * ----------------------------------------------------------- */
export const letter = {
  greeting: `Dear ${couple.her},`,
  body: `Where do I even begin? A year with you has been the softest, happiest, most colorful chapter of my life.

You walked in quietly and somehow became the loudest reason I smile. Every ordinary moment — a text, a glance, a slow afternoon doing nothing — turns golden when you’re in it.

Thank you for your patience, your warmth, and the way you make me feel completely at home in the world. I promise to keep choosing you, in the big moments and the small ones, for as long as you’ll let me.

You are my favorite hello and my hardest goodbye.`,
  signOff: 'Forever Yours,',
  signature: couple.him,
}

/* -------------------------------------------------------------
 *  INTERACTIVE SECTION DATA
 * ----------------------------------------------------------- */

// ❤️ Click-a-heart reveal messages
export const heartMessages = [
  'You are my favorite notification. 💙',
  'I’d cross a thousand skies for you.',
  'You make “forever” sound too short.',
  'Every love song makes sense now.',
  'You’re my calm and my adventure.',
  'I love you more than yesterday, less than tomorrow.',
  'Home isn’t a place — it’s you.',
  'You’re the best thing I never saw coming.',
]

// 💌 Open When letters
export const openWhen = [
  { title: 'Open when you’re happy', message: 'Then dance, love. And save me a spot beside you — I want every celebration to include me.' },
  { title: 'Open when you miss me', message: 'Close your eyes. I’m holding your hand right now. I’m always just one thought away.' },
  { title: 'Open when you’re sad', message: 'This feeling is a visitor, not a resident. You are so loved, and I’ve got you — always.' },
  { title: 'Open when you can’t sleep', message: 'Count our memories instead of sheep. I’ll be the last thought before you drift off. 💙' },
  { title: 'Open when you need courage', message: 'You are braver than you believe. And whatever happens, I’m in your corner. Go get it.' },
  { title: 'Open when you love me', message: 'Then know that wherever you are right now, someone loves you back twice as much.' },
]

// 🎡 Date Idea Wheel
export const dateIdeas = [
  'Stargazing with hot chocolate ✨',
  'Cook a new recipe together 🍜',
  'Sunset drive with our playlist 🚗',
  'Movie marathon + blanket fort 🎬',
  'Picnic in the park 🧺',
  'Visit somewhere neither of us has been 🗺️',
  'Café hopping all day ☕',
  'Dance in the kitchen at midnight 💃',
]

// ✨ Compliment Generator
export const compliments = [
  'You have the kind of heart people write poems about.',
  'The world got luckier the day you were born.',
  'You’re proof that magic is real.',
  'Your presence makes everything softer and brighter.',
  'You’re effortlessly, impossibly wonderful.',
  'Being loved by you is my favorite privilege.',
  'You could light up the darkest room just by walking in.',
  'You’re my favorite person in every universe.',
]

// 💕 Random Memory Generator
export const randomMemories = [
  'Remember when we talked until 4am and neither of us wanted to hang up?',
  'That time we got completely lost and it turned into the best day ever.',
  'The rainy afternoon we shared one umbrella and got soaked anyway, laughing.',
  'When you fell asleep mid-sentence and I couldn’t stop smiling.',
  'Our first “I love you” — I still get butterflies.',
  'The inside joke that ruined us in public more than once.',
  'When we watched the sunrise and swore we’d chase a thousand more.',
]

// 💙 Relationship Quiz (just for fun — every answer is right 😉)
export const quiz = [
  {
    q: 'Where did we first meet?',
    options: ['In a dream', 'Right where we were meant to', 'A perfectly ordinary day', 'Fate arranged it'],
    answer: 1,
  },
  {
    q: 'What’s my favorite thing about you?',
    options: ['Your smile', 'Your heart', 'Your laugh', 'All of the above'],
    answer: 3,
  },
  {
    q: 'How long do I want to be with you?',
    options: ['A while', 'A few years', 'Forever and then some', 'Until the stars burn out'],
    answer: 2,
  },
  {
    q: 'What are you to me?',
    options: ['My person', 'My home', 'My favorite adventure', 'Everything'],
    answer: 3,
  },
]

/* -------------------------------------------------------------
 *  FUTURE DREAMS — "Our Next Adventures"
 * ----------------------------------------------------------- */
export const futurePlans = [
  { icon: 'Plane', title: 'Travel', text: 'Passport stamps and window seats — the world is better explored with you.' },
  { icon: 'Sunset', title: 'Sunsets', text: 'A thousand more skies to watch with your hand in mine.' },
  { icon: 'Clapperboard', title: 'Movies', text: 'Endless movie nights, shared popcorn, and you falling asleep on my shoulder.' },
  { icon: 'Cake', title: 'Birthdays', text: 'Every candle, every wish — I want to be there for all of them.' },
  { icon: 'Heart', title: 'Anniversaries', text: 'This is just the first. Here’s to celebrating us for decades to come.' },
  { icon: 'Infinity', title: 'Forever', text: 'Whatever comes next, I choose you — again and again and again.' },
]

/* -------------------------------------------------------------
 *  FINAL SURPRISE MESSAGE
 * ----------------------------------------------------------- */
export const surprise = {
  buttonLabel: `Click Here, ${couple.her} ❤️`,
  title: `${couple.her},`,
  paragraphs: [
    'Thank you for giving me the happiest year of my life.',
    'Every smile, every conversation, every adventure, and every little moment with you has become one of my favorite memories.',
    'I hope this is only the first chapter of a lifetime of beautiful stories together.',
    'Happy First Anniversary.',
    'I love you endlessly ente kocheeeee',
  ],
  signOff: 'Forever Yours,',
  signature: `${couple.him} ❤️`,
}

/* -------------------------------------------------------------
 *  HIDDEN LETTER (unlocked via the secret heart easter egg)
 * ----------------------------------------------------------- */
export const hiddenLetter = {
  title: 'You found the secret 💙',
  body: 'Of course you did — you always find the good hidden in everything. Just know: there is no version of my life where I don’t choose you. You are my best-kept secret and my proudest announcement, all at once.',
}

/* -------------------------------------------------------------
 *  MUSIC — drop your song into src/assets/ and set the path
 * ----------------------------------------------------------- */
export const music = {
  src: publicAsset('photos/moongil-thottam.mp3'),
  title: 'Moongil Thottam',
  artist: 'For Aarcha, with love',
}

/* -------------------------------------------------------------
 *  NAVIGATION (order = scroll order)
 * ----------------------------------------------------------- */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'fun', label: 'Fun' },
  { id: 'future', label: 'Future' },
  { id: 'surprise', label: 'Surprise' },
]
