// Personalized Love Website Configuration for Soud & Aaliyah
// Edit any text, dates, or image paths here to customize the site.

const CONFIG = {
    // Names
    partnerName: "Aaliyah",
    yourName: "Soud", // Change to "Sud" if you prefer that spelling
    coupleLabel: "Soud & Aaliyah",
    pageTitle: "For Aaliyah ❤️",

    // Optional: Set your anniversary or the date you met (e.g. "2025-05-14T00:00:00")
    // Leave as "" to display the timeless quote banner until you add a date.
    relationshipStartDate: "",

    // Photos (Place your photos inside the images/ folder using these filenames)
    photos: {
        hero: {
            src: "images/us-hero.jpg",
            alt: "Soud and Aaliyah together",
            caption: "My favorite place is right beside you.",
            placeholderLabel: "Our Favorite Couple Photo"
        },
        partner: {
            src: "images/aaliyah.jpg",
            alt: "Aaliyah",
            placeholderLabel: "Aaliyah's Portrait"
        },
        you: {
            src: "images/soud.jpg",
            alt: "Soud",
            placeholderLabel: "Soud's Portrait"
        }
    },

    // Hero Section
    hero: {
        eyebrow: "Made with love, just for you",
        title: "For Aaliyah",
        subtitle: "You bring warmth, peace, and joy into every single day of my life.",
        ctaText: "Open Our Story"
    },

    // Couple Showcase Messages
    characters: {
        partnerRole: "My heart, my calm, and my favorite person in the world",
        partnerPopup: "Aaliyah, you are effortlessly beautiful inside and out. 💕",
        youRole: "Forever yours, every single day",
        youPopup: "Being yours is the easiest and best part of my life. 💖"
    },

    // Photo Memory Cards (Place memory-1.jpg through memory-4.jpg in images/)
    memories: [
        {
            src: "images/memory-1.jpg",
            alt: "Where our story began",
            tag: "Chapter One",
            title: "Where It All Began",
            caption: "From the very first moment, talking with you felt effortless — like my heart already recognized you.",
            reaction: "I still smile thinking about when we first started talking. 💫"
        },
        {
            src: "images/memory-2.jpg",
            alt: "A favorite moment together",
            tag: "Favorite Moment",
            title: "Us, At Our Best",
            caption: "No matter where we go, the best part of any day is simply having you right next to me.",
            reaction: "Every photo with you becomes my favorite one. 💕"
        },
        {
            src: "images/memory-3.jpg",
            alt: "Aaliyah smiling",
            tag: "Everyday Magic",
            title: "Your Smile & Laugh",
            caption: "That smile of yours has a way of turning an ordinary day into something I never want to end.",
            reaction: "Your smile is my favorite view in the entire world. ✨"
        },
        {
            src: "images/memory-4.jpg",
            alt: "A cozy memory together",
            tag: "Just Us",
            title: "Late Nights & Quiet Peace",
            caption: "The endless conversations, the inside jokes, and the quiet comfort of just being ourselves together.",
            reaction: "With you, even the simplest nights feel unforgettable. 🌙"
        }
    ],

    // Why I Love You Cards
    reasons: [
        {
            icon: "✨",
            title: "Your Kind Heart",
            description: "The warmth and care you show so naturally makes me fall for you all over again."
        },
        {
            icon: "😊",
            title: "Your Beautiful Smile",
            description: "One smile from you changes my whole mood and makes everything feel lighter."
        },
        {
            icon: "🕊️",
            title: "You Are My Peace",
            description: "Around you, life slows down. You feel like home no matter how busy the day is."
        },
        {
            icon: "🌟",
            title: "How You Inspire Me",
            description: "You make me want to dream bigger, love deeper, and be my best self every day."
        }
    ],

    // Love Meter
    loveMeter: {
        title: "How Much I Love You",
        value: "∞%",
        caption: "More than yesterday, less than tomorrow."
    },

    // Virtual Kiss Counter
    kissCounter: {
        title: "Virtual Kisses For You",
        buttonText: "Send a Kiss 💋",
        milestones: {
            5: "5 kisses! Hope that made you smile, Aaliyah 🥰",
            10: "10 kisses! Sending a huge hug right behind them 💕",
            25: "25 kisses! You have my whole heart 💖",
            50: "50 kisses! Still nowhere near enough for you 💘",
            100: "100 kisses! Forever obsessed with you ❤️"
        }
    },

    // Secret Love Letter
    loveLetter: {
        sectionTitle: "One Last Note From My Heart",
        envelopeLabel: "Tap to Open Your Letter",
        greeting: "My Dearest Aaliyah,",
        paragraphs: [
            "I wanted to put together a little space that belongs just to the two of us — something you can open anytime and be reminded of how deeply you are loved.",
            "Every conversation, every laugh, and every quiet moment with you means more to me than I can ever fit into words. You are my peace, my favorite person, and the brightest part of my days.",
            "Thank you for being you, for sharing your heart with me, and for making life feel so much sweeter just by being in it."
        ],
        closing: "Forever yours,",
        signature: "Soud",
        // Optional: Paste a Spotify embed URL (e.g. "https://open.spotify.com/embed/track/...")
        spotifyEmbedUrl: ""
    },

    // Background Music
    music: {
        // Optional: Add your MP3 at audio/our-song.mp3 and set localSrc to "audio/our-song.mp3"
        localSrc: "",
        useAmbientFallback: true
    }
};

window.CONFIG = CONFIG;
