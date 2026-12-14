export function resolveAssetUrl(path) {
  if (!path) return '';
  if (
    path.startsWith('data:') ||
    path.startsWith('blob:') ||
    path.startsWith('http://') ||
    path.startsWith('https://')
  ) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export const DEFAULT_CONTENT = {
  general: {
    siteTitle: 'A Little World Made for You ❤️',
    girlfriendName: 'My Love',
    welcomeHeading: 'Hey Beautiful...',
    welcomeSubheading: 'Someone has created a little world just for you.',
    welcomeButton: 'Open Your Surprise ❤️',
    birthdayHeading: 'HAPPY BIRTHDAY, MY LOVE! ❤️',
    birthdayMessage:
      'Today is all about you, your beautiful smile, your happiness, and the wonderful person you are. I hope this new chapter brings you everything your heart wishes for.',
    wishButtonText: 'Make a Wish 🎂',
    specialWishTitle: 'May Every Dream Come True ✨',
    specialWishText:
      'May this year wrap you in endless laughter, quiet peace, bright adventures, and all the love your sweet heart can hold.',
    passwordEnabled: false,
    password: 'forever',
    passwordHint: 'A word for how long I want to celebrate with you (sample: forever)',
  },
  photos: [
    {
      id: 'default-photo-1',
      src: 'images/photo-1.jpg',
      caption: 'My Favorite Place Is Right Next to You',
      date: 'Two smiles, one little world ❤️',
      isDefault: true,
    },
    {
      id: 'default-photo-2',
      src: 'images/photo-2.jpg',
      caption: 'That Bright, Contagious Smile',
      date: 'The smile that lights up my whole day',
      isDefault: true,
    },
    {
      id: 'default-photo-3',
      src: 'images/photo-3.jpg',
      caption: 'Graceful & Unforgettable',
      date: 'Every detail about you is pure magic',
      isDefault: true,
    },
    {
      id: 'default-photo-4',
      src: 'images/photo-4.jpg',
      caption: 'Four Moments, Endless Charm',
      date: 'Cutest expressions I could watch forever',
      isDefault: true,
    },
    {
      id: 'default-photo-5',
      src: 'images/photo-5.jpg',
      caption: 'Always in My Heart',
      date: 'My favorite person in the universe',
      isDefault: true,
    },
  ],
  reasonsHeading: '10 Little Things I Love About You',
  reasons: [
    {
      id: 'reason-1',
      title: 'Your beautiful smile.',
      message:
        'The second you smile, every worry I had fades away and the whole room feels brighter.',
    },
    {
      id: 'reason-2',
      title: 'Your adorable personality.',
      message:
        'Your warmth, your humor, and the gentle magic you carry make you completely unforgettable.',
    },
    {
      id: 'reason-3',
      title: 'The way you make me happy.',
      message:
        'Even on the longest days, just hearing from you turns everything into something worth smiling about.',
    },
    {
      id: 'reason-4',
      title: 'Your caring heart.',
      message:
        'You notice the smallest feelings and care so deeply for the people lucky enough to know you.',
    },
    {
      id: 'reason-5',
      title: 'Your beautiful eyes.',
      message:
        'They hold so much kindness, sparkle, and warmth that I could get lost in them every single day.',
    },
    {
      id: 'reason-6',
      title: 'The way you understand me.',
      message:
        'With you, I never have to pretend—you listen with patience and understand even the words left unsaid.',
    },
    {
      id: 'reason-7',
      title: 'Your little habits.',
      message:
        'All the tiny quirks and expressions you do without even realizing are my favorite details in the world.',
    },
    {
      id: 'reason-8',
      title: 'Every moment spent with you.',
      message:
        'Whether we are laughing out loud or doing nothing at all, time with you is always my favorite place to be.',
    },
    {
      id: 'reason-9',
      title: 'The happiness you bring into my life.',
      message:
        'You add color, softness, and joy to my world simply by existing in it.',
    },
    {
      id: 'reason-10',
      title: 'Simply because you are YOU.',
      message:
        'Nothing more, nothing less—every part of who you are is more than enough to make me fall for you all over again.',
    },
  ],
  storyHeading: 'Our Story, Our Memories, Our Forever',
  story: [
    {
      id: 'story-1',
      title: 'The day we met.',
      date: 'Chapter I',
      description:
        'I had no idea then that one simple moment was quietly becoming the beginning of my favorite story.',
      image: '',
    },
    {
      id: 'story-2',
      title: 'Our first conversation.',
      date: 'Chapter II',
      description:
        'Easy words, curious smiles, and that unmistakable spark that made me hope the conversation would never end.',
      image: '',
    },
    {
      id: 'story-3',
      title: 'The moment we became special to each other.',
      date: 'Chapter III',
      description:
        'Somewhere between little check-ins and late-night talks, you quietly became my favorite person to share everything with.',
      image: '',
    },
    {
      id: 'story-4',
      title: 'Our favourite memory.',
      date: 'Chapter IV',
      description:
        'A memory painted in warm light and pure joy—one I still hold onto whenever I want to feel close to you.',
      image: 'images/photo-1.jpg',
    },
    {
      id: 'story-5',
      title: 'Our funniest moment.',
      date: 'Chapter V',
      description:
        'Laughing until our cheeks hurt over something only the two of us would ever find that hilarious.',
      image: '',
    },
    {
      id: 'story-6',
      title: 'Our special moments.',
      date: 'Chapter VI',
      description:
        'All the sweet little pauses, inside jokes, and comforting hugs that built a world uniquely ours.',
      image: 'images/photo-3.jpg',
    },
    {
      id: 'story-7',
      title: 'Today.',
      date: 'Your Birthday ❤️',
      description:
        'Celebrating you—your kindness, your glow, and another wonderful year of your life.',
      image: '',
    },
    {
      id: 'story-8',
      title: 'Our future together.',
      date: 'Always',
      description:
        'Countless more adventures, quiet mornings, shared dreams, and birthdays side by side.',
      image: 'images/photo-5.jpg',
    },
  ],
  letter: {
    heading: 'A Little Letter For You 💌',
    buttonText: 'Open My Letter',
    body: `My love,

I don't know how to put everything I feel into words, but I want you to know how special you are to me.

Your presence makes ordinary days beautiful. Your smile gives me happiness, and every little moment with you becomes a memory I want to keep forever.

On your birthday, I wish you endless happiness, success, good health, and everything your heart desires.

Thank you for being you.

Happy Birthday, my favourite person. ❤️`,
    signature: 'With all my love, always ❤️',
  },
  finalSurprise: {
    wishLead: 'If I Could Make One Wish...',
    wishMain: 'I would wish to celebrate countless more birthdays with you.',
    wishClosing:
      "No matter how many birthdays come and go, I'll always be grateful that you exist.",
    buttonText: 'One Last Hug? ❤️',
    finalMessage:
      'Wrapping you in the biggest, warmest hug right now. Happy Birthday, my love — thank you for filling my world with so much light.',
    photo: 'images/photo-1.jpg',
    photoCaption: 'Forever grateful for you ❤️',
  },
};
