// Personalized Love Website Configuration for Soud & Aliyaah
// Edit any text, dates, or image paths here to customize the site.

const CONFIG = {
    // Names
    partnerName: "Aliyaah",
    yourName: "Soud", // Change to "Sud" if you prefer that spelling
    coupleLabel: "Soud & Aliyaah",
    pageTitle: "For Aliyaah ❤️",

    // Optional: Set your anniversary or the date you met (e.g. "2025-05-14T00:00:00")
    // Leave as "" to display the timeless quote banner until you add a date.
    relationshipStartDate: "",

    // Photos (Stored inside the images/ folder)
    photos: {
        hero: {
            src: "images/us-hero.jpg",
            alt: "Soud and Aliyaah smiling together",
            caption: "My favorite smiles, side by side.",
            placeholderLabel: "Our Favorite Couple Photo"
        },
        partner: {
            src: "images/aliyaah.jpg",
            alt: "Aliyaah",
            placeholderLabel: "Aliyaah's Portrait"
        },
        you: {
            src: "images/soud.jpg",
            alt: "Soud blowing a kiss",
            placeholderLabel: "Soud's Portrait"
        },
        rapunzel: {
            src: "images/rapunzel-aliyaah.jpg",
            alt: "Aliyaah holding up a photo of Rapunzel from Tangled",
            placeholderLabel: "My Rapunzel"
        },
        younger: {
            src: "images/younger-soud.jpg",
            alt: "Younger Soud wearing a birthday hat enjoying cake",
            caption: "Little me had no idea how lucky he would one day get.",
            placeholderLabel: "Younger Soud"
        }
    },

    // Hero Section
    hero: {
        eyebrow: "Made with love, just for you",
        title: "For Aliyaah",
        subtitle: "You bring warmth, peace, and joy into every single day of my life.",
        ctaText: "Open Our Story"
    },

    // Couple Showcase Messages
    characters: {
        partnerRole: "My heart, my calm, and my favorite person in the world",
        partnerPopup: "Aliyaah, you are effortlessly beautiful inside and out. 💕",
        youRole: "Forever yours, every single day",
        youPopup: "Sending you all my love, every single day. 💖"
    },

    // Tangled / Rapunzel Section
    tangled: {
        kicker: "My Favorite Movie, My Favorite Girl",
        title: "My Rapunzel in My Tangled World",
        quote: "\"And at last I see the light.\"",
        message: "Tangled has always been my favorite movie, and being with you feels just like that lantern scene. You are my Rapunzel in my tangled world, the warmth and light that makes everything fall into place.",
        buttonText: "Release Lanterns ✨",
        toastMessage: "You are my new dream, Aliyaah ✨"
    },

    // Photo Memory Cards
    memories: [
        {
            src: "images/memory-1.jpg",
            alt: "Soud and Aliyaah sitting on the grass making funny faces",
            tag: "Outdoors Together",
            title: "Sunny Grass & Silly Faces",
            caption: "Sitting out on the grass together, matching caps, sunglasses, and making our favorite silly faces.",
            reaction: "Even the simplest afternoon feels unforgettable with you. ☀️💕"
        },
        {
            src: "images/memory-2.jpg",
            alt: "Soud and Aliyaah sitting together on a rock in front of a waterfall",
            objectPosition: "center 48%",
            tag: "Waterfall Day",
            title: "By the Waterfall",
            caption: "Sitting together on the rock in front of the roaring waterfall, soaking in the adventure and the view.",
            reaction: "Adventures are always better when you are right beside me. 🌿✨"
        },
        {
            src: "images/memory-3.jpg",
            alt: "Aliyaah smiling at a cafe resting her chin on her hand",
            tag: "Cafe Evening",
            title: "My Favorite View",
            caption: "Sitting across from you at the cafe, smiling at how effortlessly cute you look without even trying.",
            reaction: "Your smile across the table steals my attention every time. ☕💖"
        },
        {
            src: "images/memory-4.jpg",
            alt: "Soud and Aliyaah taking a cozy selfie wearing face masks",
            tag: "Cozy Nights",
            title: "Face Masks & Pure Joy",
            caption: "Late-night skincare, goofy faces, and the quiet comfort of being completely ourselves together.",
            reaction: "Nobody else I would rather be goofy with. 🌙💕"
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
            icon: "🏮",
            title: "My Rapunzel Glow",
            description: "Just like my favorite movie, you bring light, magic, and color into my tangled world."
        }
    ],

    // Younger Me Section
    youngerMe: {
        kicker: "If Little Me Could See Us Now",
        title: "Younger Me Is Glad I Found You",
        quote: "\"Every step of growing up was leading me straight to you.\"",
        paragraphs: [
            "Look at little me right here, completely lost in birthday cake without a clue about what the future held. He had no idea that one day, after all the twists and turns of growing up, he would be lucky enough to find someone like you.",
            "If younger me could meet you today, Aliyaah, he would smile so wide knowing that you are the person who brings me peace, makes me laugh, and feels like home. Younger me is endlessly glad I found you."
        ],
        buttonText: "Send a Smile to Little Soud 🎂",
        toastMessage: "Little Soud says: Take good care of Aliyaah, big me 🥰❤️"
    },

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
            5: "5 kisses! Hope that made you smile, Aliyaah 🥰",
            10: "10 kisses! Sending a huge hug right behind them 💕",
            25: "25 kisses! You have my whole heart 💖",
            50: "50 kisses! Still nowhere near enough for you 💘",
            100: "100 kisses! Forever obsessed with you ❤️"
        }
    },

    // Our Song Section
    song: {
        kicker: "Press Play",
        sectionTitle: "Our Song",
        title: "Sasa Hivi Refix (feat. Nandy)",
        artist: "V-Be (Vijana Barubaru) feat. Nandy",
        note: "Every time this song plays, it feels like us.",
        spotifyEmbedUrl: "https://open.spotify.com/embed/track/265ao57OUk6lvIMRp3CoF6?utm_source=generator",
        spotifyUrl: "https://open.spotify.com/track/265ao57OUk6lvIMRp3CoF6",
        youtubeUrl: "https://www.youtube.com/watch?v=XiZl3hxS-G8"
    },

    // Secret Love Letter
    loveLetter: {
        sectionTitle: "One Last Note From My Heart",
        envelopeLabel: "Tap to Open Your Letter",
        greeting: "My Dearest Aliyaah,",
        paragraphs: [
            "I wanted to put together a little space that belongs just to the two of us, somewhere you can open anytime to be reminded of how deeply you are loved.",
            "Every adventure, every cafe evening, every goofy selfie, and every quiet moment with you means more to me than I can ever fit into words. You are my Rapunzel in my tangled world, my peace, and my favorite person.",
            "Thank you for being you, for sharing your heart with me, and for making life feel so much brighter just by being in it."
        ],
        closing: "Forever yours,",
        signature: "Soud",
        spotifyEmbedUrl: ""
    },

    // Background Music Button (plays Sasa Hivi Refix instead of synthetic ambient melody)
    music: {
        // Optional: Add your own MP3 at audio/our-song.mp3 and set localSrc to "audio/our-song.mp3"
        localSrc: "",
        // Full-track YouTube player ID for Sasa Hivi Refix (used on http/https)
        youtubeVideoId: "XiZl3hxS-G8",
        // Direct audio stream fallback for Sasa Hivi Refix (works everywhere including file://)
        streamSrc: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/9a/a9/ee/9aa9ee3f-1e8d-acc3-f061-933e5fab3438/mzaf_2323645422711525182.plus.aac.p.m4a",
        trackLabel: "Sasa Hivi Refix (feat. Nandy)"
    }
};

window.CONFIG = CONFIG;
