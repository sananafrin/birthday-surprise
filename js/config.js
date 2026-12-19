/**
 * ============================================================================
 * ROMANTIC BIRTHDAY WEBSITE — CENTRAL CONFIGURATION
 * Edit names, birthday date, photos, milestones, 100 reasons, letters, and
 * audio tracks right here without touching any HTML or logic files.
 * ============================================================================
 */
window.BIRTHDAY_CONFIG = {
  // Names & Personalization
  boyfriendName: "My Love",
  senderName: "Yours Forever",
  navBrand: "❤️ For My Boyfriend",
  cakeNavBrand: "For My Boyfriend ♡",

  // Birthday date (YYYY-MM-DDTHH:MM:SS). If the date is in the past, the
  // countdown automatically targets the next upcoming occurrence of that month/day!
  birthdayDate: "2026-12-25T00:00:00",
  celebrationTitle: "Happy Birthday My Love ♡",

  // Hero Section
  hero: {
    headlineLine1: "Happy Birthday",
    headlineLine2: "My Love ♡",
    description:
      "To the one who makes my life more beautiful, more peaceful, and a lot happier...\nHappy Birthday! ♡",
    polaroidImage: "public/images/hero-boyfriend.jpg",
    polaroidCaption: "Celebrating you with all my heart today and always ♡",
    reasonsTitle: "Reasons I Love You ♡",
    reasonsList: [
      "You care about me.",
      "You always support me.",
      "You make me smile.",
      "You're honest and kind.",
      "You understand me.",
      "You are simply you."
    ]
  },

  // Audio Tracks (place your .mp3 or .wav files in public/audio/)
  audio: {
    // Low-voice background song when the website opens
    backgroundOpening: {
      title: "Tere Sang Yaara ♡",
      src: "public/audio/tere-sang-yaara.m4a",
      volume: 0.42
    },
    cakeSong: {
      title: "Happy Birthday Instrumental",
      subtitle: "Make a wish, my love 🎂",
      src: "public/audio/happy-birthday.wav"
    },
    celebrationSong: {
      title: "You Said Yes ♡",
      src: "public/audio/celebration-song.mp3"
    },
    playlist: [
      {
        title: "Our Forever Playlist ♾️",
        artist: "Pal Ek Pal ♡",
        cover: "public/images/couple-bench.jpg",
        src: "public/audio/pal-ek-pal-female.m4a"
      },
      {
        title: "Starlight Promise",
        artist: "Late Night Melodies",
        cover: "public/images/couple-hands.jpg",
        src: "public/audio/starlight-promise.wav"
      },
      {
        title: "Birthday Waltz for Two",
        artist: "A Wish Upon a Candle",
        cover: "public/images/couple-birthday.jpg",
        src: "public/audio/happy-birthday.wav"
      }
    ]
  },

  // Optional video file path for "A Video Message 🎬" in the Surprise modal.
  // Leave empty ("") to play the built-in animated romantic birthday film reel!
  videoMessage: {
    videoSrc: "",
    audioSrc: "public/audio/video-message-song.mp3",
    title: "A Birthday Reel Just For You 🎬",
    captions: [
      "Every moment with you feels like my favorite song... ♡",
      "From sunlit park smiles to every adventure ahead...",
      "Your laugh is honestly my favorite sound in the whole world.",
      "Standing side by side, every place feels like home with you.",
      "Catching you look at me will always make my heart melt.",
      "Hand in hand forever — thank you for holding me so gently.",
      "Here is to countless more birthdays side by side ♡"
    ]
  },

  // Our Journey Timeline (5 editable Polaroid milestones)
  journeyMilestones: [
    {
      id: "met",
      title: "The Day We Met",
      date: "Chapter 01",
      caption: "The moment my ordinary day turned into my favorite story.",
      image: "public/images/couple-park.jpg",
      note: "I still remember how effortless it felt just sitting and smiling with you."
    },
    {
      id: "memories",
      title: "Our First Memories",
      date: "Chapter 02",
      caption: "Little dates, mirror selfies, and stealing glances when you smiled.",
      image: "public/images/couple-mirror.jpg",
      note: "Every small hangout felt like a scene I wanted to replay forever."
    },
    {
      id: "chats",
      title: "Late Night Chats",
      date: "Chapter 03",
      caption: "Hand in hand, talking about everything until we lost track of time.",
      image: "public/images/couple-hands.jpg",
      note: "Holding your hand and hearing your voice became the calmest part of my day."
    },
    {
      id: "closer",
      title: "Growing Closer",
      date: "Chapter 04",
      caption: "Peaceful afternoons together, learning each other's hearts more each day.",
      image: "public/images/couple-bench.jpg",
      note: "With you, even quiet moments feel warm and full of love."
    },
    {
      id: "now",
      title: "Now You & Me",
      date: "Always ♡",
      caption: "Still falling for you every single day — Happy Birthday, my love!",
      image: "public/images/couple-garden.jpg",
      note: "No matter how many seasons pass, you will always be my favorite person."
    }
  ],

  // Our Memories Polaroid Gallery (editable photos & captions)
  memoriesGallery: [
    {
      title: "Pink Birthday Surprise",
      date: "Special Day",
      category: "Together",
      image: "public/images/couple-birthday.jpg",
      caption: "Roses, pink balloons, and my favorite person kneeling with love."
    },
    {
      title: "Sunlit Park Selfie",
      date: "Sweet Beginnings",
      category: "Dates",
      image: "public/images/couple-park.jpg",
      caption: "Just two big smiles under the afternoon trees."
    },
    {
      title: "Laughing In The Hills",
      date: "Tea Garden",
      category: "Trips",
      image: "public/images/couple-traditional.jpg",
      caption: "Your laugh makes every mountain view even brighter."
    },
    {
      title: "Hillside Love",
      date: "Favorite Trip",
      category: "Trips",
      image: "public/images/couple-garden.jpg",
      caption: "Standing side by side where every view feels like home."
    },
    {
      title: "Mirror Selfie Date",
      date: "Cozy Day",
      category: "Dates",
      image: "public/images/couple-mirror.jpg",
      caption: "Capturing little moments when I catch you looking at me."
    },
    {
      title: "Hand In Hand Forever",
      date: "Always",
      category: "Love",
      image: "public/images/couple-hands.jpg",
      caption: "My safest place will always be right here in your hand."
    },
    {
      title: "Quiet Bench Talks",
      date: "Peaceful View",
      category: "Together",
      image: "public/images/couple-bench.jpg",
      caption: "Looking at you like there is nowhere else I would rather be."
    }
  ],

  // Open When Letters + Special Birthday Letter
  specialBirthdayLetter: {
    title: "My Birthday Letter To You 💌",
    greeting: "Dearest My Love,",
    paragraphs: [
      "Happy Birthday to the boy who makes my heart feel so safe, so seen, and so deeply loved. Every day with you feels like a gentle blessing I never want to take for granted.",
      "Thank you for your patience, your warm hugs, the way you listen to my tiniest stories, and the way you always find a way to make me smile even on tired days.",
      "On your birthday, my only wish is that life gives you back twice the kindness, joy, and light you bring into my world every single day. I am so proud of you, and I love you more than words on a screen could ever hold."
    ],
    signOff: "Forever & Always Yours ♡"
  },

  openWhenLetters: [
    {
      id: "sad",
      label: "Open when you're sad.",
      badge: "A Warm Hug 🤍",
      title: "For the Heavy Days ♡",
      body: "Hey love, take a slow deep breath for me. Whatever is weighing on your heart right now, you do not have to carry it alone. Remember how strong you are, how far you have come, and that my arms are always waiting for you. Better, brighter mornings are on their way—and I will be right here beside you through every single cloud."
    },
    {
      id: "miss",
      label: "Open when you miss me.",
      badge: "Right Beside You 💗",
      title: "Whenever Distance Feels Too Long ♡",
      body: "If you are reading this, just know I am probably thinking of you at this exact second too. Close your eyes and remember our favorite laugh together, the warmth of holding hands, and how soon we will see each other again. No matter how many miles or hours sit between us, my heart never leaves your side."
    },
    {
      id: "angry",
      label: "Open when you're angry.",
      badge: "Gentle Peace 🌸",
      title: "When the World Feels Loud ♡",
      body: "Pause right here and unclench your shoulders, sweetheart. It is completely okay to feel frustrated or overwhelmed—your feelings always matter. Drink a glass of water, step away from whatever sparked the storm, and remember that I am always on your team. Talk to me when you are ready; I am listening with love, never judgment."
    },
    {
      id: "happy",
      label: "Open when you're happy.",
      badge: "Pure Sunshine ✨",
      title: "Celebrate Every Smile ♡",
      body: "Seeing you happy is genuinely my favorite sight in the whole world! Whatever made you smile today, hold onto that sparkle and let yourself soak in every second of it. Tell me all about it so I can cheer for you twice as loud. You deserve a lifetime of moments that make your eyes shine just like this!"
    }
  ],

  // 100 Reasons I Love You
  reasons100: [
    "The gentle way you look at me when I'm talking about something I love.",
    "How safe and calm I feel the moment you hold my hand.",
    "Your laugh — it is honestly my favorite sound in the entire universe.",
    "The way you always check if I got home safely.",
    "How you remember tiny details I mentioned weeks ago.",
    "Your patience with me even when I'm overthinking everything.",
    "The warmth of your hugs that instantly melts away a stressful day.",
    "How honestly and kindly you treat the people around you.",
    "The way your eyes light up when you talk about your passions.",
    "How you never make me feel like I'm too much.",
    "Your goofy jokes that always catch me off guard and make me giggle.",
    "The way you support my dreams like they are your own.",
    "How comforting your voice sounds late at night.",
    "The little texts you send just to remind me you're thinking of me.",
    "How you always know when something is bothering me before I even say it.",
    "Your soft, thoughtful heart behind that strong exterior.",
    "The way you share the last bite of food with me.",
    "How you celebrate my smallest wins like they are huge milestones.",
    "Your adorable sleepy voice in the morning.",
    "The way you make ordinary errands feel like cute mini dates.",
    "How deeply you care about doing the right thing.",
    "Your reassuring squeeze when I'm nervous in a crowd.",
    "How effortlessly you turn my bad moods upside down.",
    "The way you listen — really listen — without rushing me.",
    "Your loyalty and the peace I feel trusting you completely.",
    "How handsome you look even when you just woke up.",
    "The gentle way you wipe away my tears and tell me it'll be okay.",
    "Your curiosity and the fun facts you love sharing with me.",
    "How you always try to make sure I'm warm and comfortable.",
    "The way you hold the door open and walk on the roadside for me.",
    "Your dedication and how hard you work toward your goals.",
    "How you let me be completely weird and unfiltered around you.",
    "The way you say my name softly when it's just the two of us.",
    "How proud you make me every single day just by being yourself.",
    "Your playful teasing that always ends in a sweet compliment.",
    "The quiet comfort of sitting next to you without needing any words.",
    "How you never give up on us when things get busy.",
    "Your kindness toward animals and little kids.",
    "The way you still give me butterflies after all this time.",
    "How you look after me when I'm feeling under the weather.",
    "Your genuine smile that lights up every room you walk into.",
    "The way you apologize sincerely and care about fixing things.",
    "How you respect my boundaries and value my feelings.",
    "Your comforting presence that feels like home to me.",
    "The way you encourage me whenever I doubt myself.",
    "How cute you look when you're concentrating on something.",
    "The sweet goodnight messages that help me sleep peacefully.",
    "Your sense of humor that turns awkward moments into inside jokes.",
    "How you notice when I change something small about my look.",
    "The way you wrap your arm around me like I'm precious to you.",
    "Your big heart that always sees the good in people.",
    "How easy it is to picture a whole bright future with you.",
    "The way you motivate me to grow into a happier, kinder person.",
    "How you never let me go to sleep upset.",
    "Your soft spot for sweet treats and cozy evenings.",
    "The way you keep my secrets safe like treasures.",
    "How every song sounds a little more romantic when I think of you.",
    "Your steady calm whenever life gets chaotic.",
    "The excitement I feel whenever I see your name pop up on my phone.",
    "How thoughtfully you plan little surprises just to see me smile.",
    "Your warm hands on cold evenings.",
    "The way you laugh with your whole heart.",
    "How you make even Monday mornings feel lighter.",
    "Your honesty — I never have to guess where I stand with you.",
    "The gentle way you kiss my forehead when I'm tired.",
    "How you defend me and stand up for what matters.",
    "The sparkle in your eyes when you're genuinely happy.",
    "How every memory with you feels worth framing in a Polaroid.",
    "Your resilience when facing tough days.",
    "The way you make me feel chosen every single day.",
    "How you forgive gently and love wholeheartedly.",
    "Your comforting scent that stays on my favorite hoodie.",
    "The way you dream big while staying humble.",
    "How you turn quiet nights into my favorite adventures.",
    "Your sweet compliments when I least expect them.",
    "The way you cheer me up with zero effort at all.",
    "How gentle you are with my heart.",
    "Your determination to keep growing together.",
    "The way you smile back at me across a crowded space.",
    "How peaceful my mind becomes whenever you're around.",
    "Your thoughtfulness toward my family and friends.",
    "The cute expressions you make when you're deciding what to eat.",
    "How you make me feel beautiful even on my messiest days.",
    "Your sincerity — nothing about your love feels fake.",
    "The way you turn mistakes into lessons instead of arguments.",
    "How much fun we have doing literally nothing together.",
    "Your tender heart that isn't afraid to show love.",
    "The way you stay up just a little longer to talk to me.",
    "How every sunset reminds me of sitting beside you.",
    "Your gentle guidance whenever I feel lost.",
    "The way you hold onto my pinky or play with my fingers.",
    "How you make waiting for tomorrow exciting.",
    "Your unconditional support during my busiest weeks.",
    "The warmth in your voice whenever you say 'I love you.'",
    "How you bring out the softest, happiest version of me.",
    "The way you make our little world feel magical.",
    "How grateful I am that our paths crossed.",
    "Because every day with you feels like a gift.",
    "Because loving you is the easiest thing my heart has ever done.",
    "Simply because you are you — my favorite person forever. ♡"
  ],

  // Secret Password Vault ("The Vault") before revealing the Proposal
  vault: {
    title: "The Vault",
    subtitle: "Enter secret date",
    // Secret code for The Vault. Change anytime!
    secretCode: "72626",
    unlockButtonText: "UNLOCK GIFT 💝",
    hintText: "Hint: Our 5-digit special code ♡"
  },

  // Keepsake card text for "Save This Moment" on proposal celebration
  keepsake: {
    title: "She & He — Forever Begins ♡",
    subtitle: "Yes! I Will Be Yours Forever 💍",
    message: "Saved with all my love on your special birthday celebration."
  }
};
