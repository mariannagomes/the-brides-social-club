window.CLUB_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. BRANDING & CLUB DOOR (SCREEN 01)
  // --------------------------------------------------------------------------
  brand: {
    clubNameLine1: "THE BRIDE'S",
    clubNameLine2: "SOCIAL CLUB",
    doorBadge: "PRIVATE EVENT • INVITATION Nº 001 • MEMBERS ONLY",
    tagline: "One bride. Her favorite people. One unforgettable celebration.",
    secondaryPhrase: "Membership granted to those who love the bride.",
    enterButtonLabel: "REQUEST ACCESS",
    enableAudioToggle: true
  },

  // --------------------------------------------------------------------------
  // 2. THEME COLORS & TYPOGRAPHY
  // --------------------------------------------------------------------------
  theme: {
    colors: {
      cherryRed: "#C92F43",
      bubblegumPink: "#F4A8C3",
      butterYellow: "#F5DC86",
      warmCream: "#FFF8EB",
      deepBurgundy: "#591C32",
      chocolateBrown: "#38241F"
    },
    fonts: {
      serifDisplay: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
      sansBody: "'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif",
      scriptAccent: "'Pinyon Script', 'Brush Script MT', cursive"
    }
  },

  // --------------------------------------------------------------------------
  // 3. EDITORIAL HERO (SECTION 02)
  // --------------------------------------------------------------------------
  hero: {
    issueCaption: "THE BRIDE-TO-BE ISSUE.",
    headlineLine1: "SHE SAID YES.",
    headlineLine2: "NOW LET'S CELEBRATE HER.",
    brideDisplayName: "CAMILLE LAURENT",
    eventDateDisplay: "SATURDAY, SEPTEMBER 19, 2026",
    heroPortrait: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 750'><rect width='600' height='750' fill='%23F4A8C3'/><rect x='24' y='24' width='552' height='702' fill='none' stroke='%23591C32' stroke-width='2'/><text x='300' y='340' font-family='Georgia,serif' font-size='28' fill='%23591C32' text-anchor='middle' letter-spacing='4'>THE BRIDE-TO-BE</text><text x='300' y='390' font-family='Georgia,serif' font-style='italic' font-size='42' fill='%23C92F43' text-anchor='middle'>Cover Portrait</text><text x='300' y='440' font-family='sans-serif' font-size='14' fill='%2338241F' text-anchor='middle' letter-spacing='3'>ISSUE N° 001 • 2026</text></svg>",
    heroPortraitAlt: "Editorial cover portrait of the bride-to-be"
  },

  // --------------------------------------------------------------------------
  // 4. THE BRIDE'S FILE (SECTION 03)
  // --------------------------------------------------------------------------
  brideProfile: {
    sectionLabel: "03 — THE BRIDE'S FILE",
    sectionTitle: "THE DOSSIER",
    fullName: "Camille Sophie Laurent",
    weddingDate: "November 14, 2026 • Château de Villette",
    favoriteDrink: "Dirty Gin Martini (extra olives) & Rosé Champagne",
    favoriteSong: "“L'Amour Toujours” / Anything by Sade after midnight",
    bio: "Creative director by day, incurable romantic by night. Known for hosting spontaneous dinner parties, curating impeccable playlists, and never saying no to a champagne tower. Join her inner circle for an afternoon of glamour, laughter, and unapologetic celebration before she walks down the aisle.",
   portrait: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 620'><rect width='500' height='620' fill='%23F5DC86'/><rect x='20' y='20' width='460' height='580' fill='none' stroke='%2338241F' stroke-width='2'/><text x='250' y='290' font-family='Georgia,serif' font-size='24' fill='%2338241F' text-anchor='middle' letter-spacing='3'>MEMBER DOSSIER</text><text x='250' y='335' font-family='Georgia,serif' font-style='italic' font-size='34' fill='%23C92F43' text-anchor='middle'>Bride Profile</text></svg>",
    funFacts: [
      {
        number: "01",
        title: "THE PROPOSAL",
        text: "Said 'yes' on a rainy rooftop in Paris before he even finished opening the velvet ring box."
      },
      {
        number: "02",
        title: "SIGNATURE MOVE",
        text: "Can identify any 90s R&B track within the first two seconds of the intro."
      },
      {
        number: "03",
        title: "SECRET TALENT",
        text: "Makes homemade tiramisu from scratch and always brings emergency heel pads."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. EVENT DETAILS — THE APPOINTMENT (SECTION 04)
  // --------------------------------------------------------------------------
  eventDetails: {
    sectionLabel: "04 — THE APPOINTMENT",
    sectionTitle: "THE APPOINTMENT",
    date: "Saturday, September 19, 2026",
    time: "2:00 PM — 8:00 PM",
    venue: "Villa Rose — The Velvet Conservatory",
    address: "428 Mercer Street, Penthouse Suite, New York, NY 10013",
    dressCodeSummary: "Cocktail Editorial • Cherry, Buttercream & Espresso",
    specialInstructions: "Valet parking is available at the Mercer entrance. Please arrive by 2:15 PM sharp for the welcome coupe toast. Phones encouraged, good vibes mandatory.",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=428+Mercer+Street+New+York+NY+10013",
    mapsButtonLabel: "OPEN IN GOOGLE MAPS"
  },

  // --------------------------------------------------------------------------
  // 6. COUNTDOWN TIMER (SECTION 05)
  // --------------------------------------------------------------------------
  countdown: {
    sectionLabel: "05 — SAVE THE HOUR",
    headline: "THE COUNTDOWN TO THE GIRLS' DAY.",
    // Format: YYYY-MM-DDTHH:MM:SS (24-hour local or timezone offset)
    targetDateISO: "2027-06-15T14:00:00",
    completedMessage: "THE DOORS ARE OPEN. IT'S SHOWTIME!"
  },

  // --------------------------------------------------------------------------
  // 7. DRESS CODE & STYLE EDIT (SECTION 06)
  // --------------------------------------------------------------------------
  dressCode: {
    sectionLabel: "06 — STYLE PROTOCOL",
    title: "DRESS LIKE YOU HAVE A RESERVATION AT THE MOST EXCLUSIVE CLUB.",
    subtitle: "Think off-duty fashion editor meets rooftop aperitivo. Slip dresses, tailored sets, satin bows, and statement sunglasses.",
    styleInstructions: "We kindly request guests dress within our signature editorial palette. Avoid pure white or ivory—those belong exclusively to our bride.",
    paletteSwatches: [
      { name: "Cherry Rouge", hex: "#C92F43" },
      { name: "Bubblegum Silk", hex: "#F4A8C3" },
      { name: "Buttercream", hex: "#F5DC86" },
      { name: "Deep Burgundy", hex: "#591C32" },
      { name: "Espresso", hex: "#38241F" }
    ],
    lookbookCards: [
      {
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 480'><rect width='400' height='480' fill='%23C92F43'/><text x='200' y='230' font-family='Georgia,serif' font-size='22' fill='%23FFF8EB' text-anchor='middle' letter-spacing='3'>LOOK 01</text><text x='200' y='268' font-family='Georgia,serif' font-style='italic' font-size='26' fill='%23F5DC86' text-anchor='middle'>Cherry &amp; Burgundy</text></svg>",
        tag: "LOOK 01 • THE STATEMENT",
        title: "Cherry & Burgundy Silk",
        caption: "Bias-cut midi dresses, structured corsets, and strappy metallic heels."
      },
      {
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 480'><rect width='400' height='480' fill='%23F5DC86'/><text x='200' y='230' font-family='Georgia,serif' font-size='22' fill='%2338241F' text-anchor='middle' letter-spacing='3'>LOOK 02</text><text x='200' y='268' font-family='Georgia,serif' font-style='italic' font-size='26' fill='%23C92F43' text-anchor='middle'>Butter &amp; Blush</text></svg>",
        tag: "LOOK 02 • THE LUMINOUS",
        title: "Butter Yellow & Blush",
        caption: "Draped satin sets, sculptural gold earrings, and vintage mini bags."
      },
      {
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 480'><rect width='400' height='480' fill='%2338241F'/><text x='200' y='230' font-family='Georgia,serif' font-size='22' fill='%23FFF8EB' text-anchor='middle' letter-spacing='3'>LOOK 03</text><text x='200' y='268' font-family='Georgia,serif' font-style='italic' font-size='26' fill='%23F4A8C3' text-anchor='middle'>Espresso Chic</text></svg>",
        tag: "LOOK 03 • THE TAILORED",
        title: "Espresso Chic",
        caption: "Sharp linen suiting, silk scarves, and bold cherry lip color."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 8. THE ITINERARY — THE LINEUP (SECTION 07)
  // --------------------------------------------------------------------------
  itinerary: {
    sectionLabel: "07 — RUN OF SHOW",
    title: "THE LINEUP.",
    note: "Curated moments—subject to spontaneous champagne refills.",
    schedule: [
      {
        time: "02:00 PM",
        activity: "WELCOME DRINKS & CHECK-IN",
        detail: "Signature cherry spritzes, custom member badges, and polaroid portraits at the door."
      },
      {
        time: "02:45 PM",
        activity: "THE BRIDE'S ENTRANCE",
        detail: "Raise your glasses as Camille makes her official debut into the club."
      },
      {
        time: "03:30 PM",
        activity: "CHAMPAGNE TOWER & TOASTS",
        detail: "Bubbles overflowing and heartfelt words from the maid of honor and inner circle."
      },
      {
        time: "04:30 PM",
        activity: "GAMES & CONFESSIONS",
        detail: "Playful bridal trivia, 'Who Knows Her Best,' and sealed envelope dares."
      },
      {
        time: "06:00 PM",
        activity: "CANDLELIT DINNER",
        detail: "Family-style Italian feast, truffle pasta, and dessert martinis."
      },
      {
        time: "07:15 PM",
        activity: "DANCING & VINYL SET",
        detail: "Heels off, volume up—celebrating until the final song."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 9. THE GIRLS' CLUB RSVP (SECTION 08)
  // --------------------------------------------------------------------------
  rsvp: {
    sectionLabel: "08 — GUEST LIST",
    title: "ARE YOU ON THE LIST?",
    subtitle: "Kindly confirm your attendance by August 25, 2026.",
    deadlineText: "RSVP DEADLINE: AUGUST 25, 2026",
    maxGuestsPerInvite: 2,
    /**
     * SUBMISSION MODE:
     * - "demo": Static preview mode. Shows an instant VIP confirmation pass and
     *   explains clearly how to connect Formspree / Netlify Forms for live collection.
     * - "formspree": Sends real POST requests to your Formspree endpoint URL below.
     * - "netlify": Enables native Netlify Forms (`data-netlify="true"`).
     */
    submissionMode: "demo",
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
    hostContactEmail: "host@thebridessocialclub.com"
  },

  // --------------------------------------------------------------------------
  // 10. THE BRIDE'S PHOTO DIARY — THE EVIDENCE (SECTION 09)
  // --------------------------------------------------------------------------
  photoDiary: {
    sectionLabel: "09 — ARCHIVE",
    title: "THE EVIDENCE.",
    subtitle: "Click any photograph to inspect the full-screen editorial plate.",
    photos: [
       {
        src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 600'><rect width='500' height='600' fill='%23591C32'/><text x='250' y='290' font-family='Georgia,serif' font-size='22' fill='%23FFF8EB' text-anchor='middle' letter-spacing='3'>ARCHIVE 01</text><text x='250' y='330' font-family='Georgia,serif' font-style='italic' font-size='28' fill='%23F4A8C3' text-anchor='middle'>Paris at Dusk</text></svg>",
        caption: "01 / PARIS AT DUSK — Minutes after she said yes.",
        aspect: "tall"
      },
      {
        src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 450'><rect width='600' height='450' fill='%23F4A8C3'/><text x='300' y='215' font-family='Georgia,serif' font-size='22' fill='%23591C32' text-anchor='middle' letter-spacing='3'>ARCHIVE 02</text><text x='300' y='255' font-family='Georgia,serif' font-style='italic' font-size='28' fill='%23C92F43' text-anchor='middle'>Amalfi Coast</text></svg>",
        caption: "02 / AMALFI COAST — Summer aperitivo with the founding members.",
        aspect: "wide"
      },
      {
        src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 500'><rect width='500' height='500' fill='%23F5DC86'/><text x='250' y='240' font-family='Georgia,serif' font-size='22' fill='%2338241F' text-anchor='middle' letter-spacing='3'>ARCHIVE 03</text><text x='250' y='280' font-family='Georgia,serif' font-style='italic' font-size='28' fill='%23C92F43' text-anchor='middle'>Midnight Toast</text></svg>",
        caption: "03 / MIDNIGHT TOAST — Celebrating the engagement in Soho.",
        aspect: "standard"
      },
      {
        src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 500'><rect width='500' height='500' fill='%23C92F43'/><text x='250' y='240' font-family='Georgia,serif' font-size='22' fill='%23FFF8EB' text-anchor='middle' letter-spacing='3'>ARCHIVE 04</text><text x='250' y='280' font-family='Georgia,serif' font-style='italic' font-size='28' fill='%23F5DC86' text-anchor='middle'>Sunday Archive</text></svg>",
        caption: "04 / SUNDAY ARCHIVE — Unfiltered laughter and espresso martinis.",
        aspect: "standard"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 11. NOTES FOR THE BRIDE — MESSAGE WALL (SECTION 10)
  // --------------------------------------------------------------------------
  notesWall: {
    sectionLabel: "10 — MEMBER DISPATCHES",
    title: "A LITTLE SOMETHING FOR HER.",
    subtitle: "Leave a favorite memory, marriage advice, or a toast for Camille.",
    initialNotes: [
      {
        author: "SOPHIE M.",
        role: "Maid of Honor",
        message: "From college dorm room dreams to watching you marry the love of your life—cannot wait to celebrate you endlessly!"
      },
      {
        author: "CLAIRE D.",
        role: "Inner Circle",
        message: "Here is to a lifetime of spontaneous trips, late-night kitchen dances, and unconditional love. Love you endlessly!"
      },
      {
        author: "ELENA R.",
        role: "Bridesmaid",
        message: "No one deserves this magic more than you. Champagne is already chilling!"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 12. THE GIFT EDIT (SECTION 11)
  // --------------------------------------------------------------------------
  giftEdit: {
    enabled: true,
    sectionLabel: "11 — CURATED WISHLIST",
    title: "THINGS SHE MIGHT LOVE.",
    intro: "Your presence at the club is truly the greatest gift. For those who have asked, we have curated a small edit of honeymoon & home favorites.",
    items: [
      {
        category: "THE REGISTRY",
        title: "Official Wedding & Home Registry",
        description: "Timeless tableware, crystal coupes, and heirloom linens for the newlyweds' apartment.",
        buttonLabel: "VIEW REGISTRY",
        url: "https://www.zola.com"
      },
      {
        category: "HONEYMOON FUND",
        title: "Amalfi & Capri Escape",
        description: "Contribute toward sunset boat charters, coastal dinners, and seaside aperitivos.",
        buttonLabel: "CONTRIBUTE TO FUND",
        url: "https://www.honeyfund.com"
      },
      {
        category: "PERSONAL TOUCH",
        title: "Lingerie & Silk Edit",
        description: "Sizes: Top S • Bottom S • Slip Dress US 4. Favorite shades: Warm Cream, Butter Yellow & Cherry.",
        buttonLabel: "STYLE NOTES",
        url: "#dress-code"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 13. THE FINAL PAGE (SECTION 12)
  // --------------------------------------------------------------------------
  closing: {
    headlineLine1: "THE BRIDE'S SOCIAL CLUB.",
    headlineLine2: "ONE DAY. A THOUSAND MEMORIES.",
photo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 500'><rect width='600' height='500' fill='%23591C32'/><rect x='20' y='20' width='560' height='460' fill='none' stroke='%23F5DC86' stroke-width='2'/><text x='300' y='240' font-family='Georgia,serif' font-size='24' fill='%23FFF8EB' text-anchor='middle' letter-spacing='4'>THE BRIDE'S SOCIAL CLUB</text><text x='300' y='285' font-family='Georgia,serif' font-style='italic' font-size='32' fill='%23F4A8C3' text-anchor='middle'>Until We Toast</text></svg>",
    thankYouMessage: "Thank you for being part of the women who shaped her story, cheered her on, and made every chapter brighter. See you inside the club.",
    signature: "With love, The Host Committee",
    backToTopLabel: "RETURN TO TOP ↑"
  }
};