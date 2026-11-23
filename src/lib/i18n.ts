export const locales = ['sq', 'it', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'sq'

export const dateLocales: Record<Locale, string> = { sq: 'sq-AL', it: 'it-IT', en: 'en-GB' }

const en = {
  meta: {
    title: 'Klid Film | Wedding photo and film in Albania',
    description:
      'Wedding photography, film and drone in Albania by Klidjon Gozhina. See the albums and book your date.'
  },
  nav: {
    portfolio: 'Portfolio',
    about: 'About',
    contact: 'Contact',
    dashboard: 'Dashboard',
    signIn: 'Sign in',
    account: 'Account',
    book: 'Book your date',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    profile: 'Profile',
    settings: 'Settings',
    signOut: 'Sign out'
  },
  hero: {
    title: 'Wedding photo and film,',
    titleEm: 'as you lived it',
    cta: 'Book your date',
    orMessage: 'Or message Klidjon on',
    facts: [
      { top: 'Photo and film', bottom: 'A full team' },
      { top: 'Cinema cameras and drones', bottom: 'Latest gear' },
      { top: 'Files, prints, CD', bottom: 'You choose' }
    ],
    note: 'You live the day. We make it last forever.'
  },
  services: {
    heading: 'Photo, film and drone, with the latest gear'
  },
  albums: {
    seeAll: 'See the whole portfolio',
    groups: {
      weddings: {
        name: 'Weddings',
        points: ['From getting ready to the last dance', 'A team of photographers and videographers', 'Files, prints or a CD']
      },
      engagements: {
        name: 'Engagements',
        points: ['Engagement parties', 'Portraits of the two of you', 'Photo and film']
      },
      events: {
        name: 'Events',
        points: ['Birthdays, baptisms and parties', 'Photo and film', 'Drone when the place allows it']
      },
      videoclips: {
        name: 'Videoclips',
        points: ['Music videos', 'Wedding films and promos', 'Filmed and edited by Klidjon']
      }
    },
    soon: 'New work is on the way.'
  },
  faq: {
    heading: 'Questions',
    items: [
      {
        q: 'How do I book?',
        a: 'Send your name and wedding date on WhatsApp. Klidjon replies with whether he is free and what the day includes.'
      },
      {
        q: 'Do you film as well?',
        a: 'Yes. Our team covers photo, film and drone together, with the latest cameras, so you plan everything with us in one place.'
      },
      { q: 'When do I pay?', a: 'In cash, after you have chosen your photos.' },
      { q: 'How do I receive my photos?', a: 'As files, as prints or on a CD. The originals are yours to keep.' }
    ]
  },
  booking: {
    heading: 'Book your date',
    message: 'Hi Klidjon, I am {name}. Are you free on {date} for a wedding?',
    yourName: '[your name]',
    yourDate: '[your date]',
    nameLabel: 'Your name',
    dateLabel: 'Wedding date',
    send: 'Send on WhatsApp',
    orCall: 'Or call'
  },
  footer: {
    line: 'One day, yours forever.',
    phone: 'Phone and WhatsApp',
    instagram: 'Instagram'
  },
  portfolio: {
    title: 'Weddings, engagements, events',
    text: 'Photos and film by Klidjon Gozhina from weddings, engagements and events across Albania, plus videoclips.',
    action: 'Book your date',
    all: 'All work',
    filter: 'Filter the portfolio',
    empty: 'This album does not exist. Choose one of the albums above.'
  },
  about: {
    title: 'Meet Klidjon Gozhina',
    text: 'The team behind Klid Film, and how working with us goes from the first message to your photos.',
    action: 'Book your date',
    letterHeading: 'About Klidjon',
    letter: [
      'I am Klidjon, and Klid Film is the name of my work: photographs and film of weddings, engagements and the nights around them.',
      'Most weddings run late into the night, full of dancing, family and sparklers. We stay until the last song, so no moment is missing from your story.',
      'My team and I photograph and film the whole day with the latest cameras, lenses and lights. When the venue allows it, we also fly a drone, so you see the place the way no guest does.',
      'After the wedding you get your own gallery on this site. You choose the photos you want, and you decide on files, prints or a CD.'
    ],
    role: 'Founder of Klid Film',
    processHeading: 'How booking works',
    processText: 'Everything happens on WhatsApp and on this site. You pay in cash once you have chosen your photos.',
    stages: [
      {
        when: 'Before the wedding',
        rows: [
          { what: 'Send your date on WhatsApp', time: 'one message' },
          { what: 'Plan the day together', time: 'call or meet' }
        ]
      },
      {
        when: 'On the day',
        rows: [
          { what: 'Getting ready and ceremony', time: 'afternoon' },
          { what: 'Party, first dance and cake', time: 'evening' },
          { what: 'Drone over the venue', time: 'if allowed' }
        ]
      },
      {
        when: 'After the wedding',
        rows: [
          { what: 'Your private gallery opens', time: 'online' },
          { what: 'Choose your photos and format', time: 'at your pace' },
          { what: 'Pay in cash and take the originals', time: 'same visit' }
        ]
      }
    ],
    processFoot: ['Your photos as files, prints or a CD', 'yours to keep']
  },
  contact: {
    title: 'Talk to Klidjon about your wedding',
    text: 'WhatsApp is the fastest way to reach us. Send your date and the place, and we will tell you if we are free.',
    action: 'Message on WhatsApp',
    other: 'Other ways to reach us',
    phone: 'Phone'
  }
}

export type Dictionary = typeof en

const sq: Dictionary = {
  meta: {
    title: 'Klid Film | Foto dhe video dasme në Shqipëri',
    description:
      'Fotografi, video dhe dron për dasma në Shqipëri nga Klidjon Gozhina. Shikoni albumet dhe rezervoni datën.'
  },
  nav: {
    portfolio: 'Portofoli',
    about: 'Rreth meje',
    contact: 'Kontakt',
    dashboard: 'Paneli',
    signIn: 'Hyr',
    account: 'Llogaria',
    book: 'Rezervo datën',
    openMenu: 'Hap menunë',
    closeMenu: 'Mbyll menunë',
    language: 'Gjuha',
    profile: 'Profili',
    settings: 'Cilësimet',
    signOut: 'Dil'
  },
  hero: {
    title: 'Foto dhe video dasme,',
    titleEm: 'ashtu siç e përjetuat',
    cta: 'Rezervo datën',
    orMessage: 'Ose i shkruani Klidjonit në',
    facts: [
      { top: 'Foto dhe video', bottom: 'Ekip i plotë' },
      { top: 'Kamera kinematografike dhe dronë', bottom: 'Teknologjia më e fundit' },
      { top: 'Skedarë, printime, CD', bottom: 'Ju zgjidhni' }
    ],
    note: 'Ju e jetoni ditën. Ne e bëjmë të përjetshme.'
  },
  services: {
    heading: 'Foto, video dhe dron, me teknologjinë më të fundit'
  },
  albums: {
    seeAll: 'Shikoni gjithë portofolin',
    groups: {
      weddings: {
        name: 'Dasma',
        points: ['Nga përgatitjet deri te vallja e fundit', 'Ekip fotografësh dhe videografësh', 'Skedarë, printime ose CD']
      },
      engagements: {
        name: 'Fejesa',
        points: ['Festa fejese', 'Portrete të të dyve', 'Foto dhe video']
      },
      events: {
        name: 'Evente',
        points: ['Ditëlindje, pagëzime dhe festa', 'Foto dhe video', 'Dron kur vendi e lejon']
      },
      videoclips: {
        name: 'Videoklipe',
        points: ['Videoklipe muzikore', 'Filma dasme dhe promo', 'Xhiruar dhe montuar nga Klidjoni']
      }
    },
    soon: 'Punë të reja po vijnë së shpejti.'
  },
  faq: {
    heading: 'Pyetje',
    items: [
      {
        q: 'Si rezervoj?',
        a: 'Dërgoni emrin dhe datën e dasmës në WhatsApp. Klidjoni ju thotë nëse është i lirë dhe çfarë përfshin dita.'
      },
      {
        q: 'A bëni edhe video?',
        a: 'Po. Ekipi ynë mbulon foto, video dhe dron së bashku, me kamerat më të fundit, ndaj gjithçka e planifikoni me ne në një vend.'
      },
      { q: 'Kur paguaj?', a: 'Me para në dorë, pasi të keni zgjedhur fotot.' },
      { q: 'Si i marr fotot?', a: 'Si skedarë, të printuara ose në CD. Origjinalet mbeten tuajat.' }
    ]
  },
  booking: {
    heading: 'Rezervoni datën',
    message: 'Përshëndetje Klidjon, jam {name}. A jeni i lirë më {date} për një dasmë?',
    yourName: '[emri juaj]',
    yourDate: '[data juaj]',
    nameLabel: 'Emri juaj',
    dateLabel: 'Data e dasmës',
    send: 'Dërgo në WhatsApp',
    orCall: 'Ose telefononi'
  },
  footer: {
    line: 'Një ditë, e juaja përgjithmonë.',
    phone: 'Telefon dhe WhatsApp',
    instagram: 'Instagram'
  },
  portfolio: {
    title: 'Dasma, fejesa, evente',
    text: 'Foto dhe video nga Klidjon Gozhina, nga dasma, fejesa dhe evente në gjithë Shqipërinë, si dhe videoklipe.',
    action: 'Rezervo datën',
    all: 'Të gjitha',
    filter: 'Filtro portofolin',
    empty: 'Ky album nuk ekziston. Zgjidhni një nga albumet më lart.'
  },
  about: {
    title: 'Njihuni me Klidjon Gozhinën',
    text: 'Ekipi pas Klid Film, dhe si shkon puna me ne, nga mesazhi i parë deri te fotot tuaja.',
    action: 'Rezervo datën',
    letterHeading: 'Rreth Klidjonit',
    letter: [
      'Jam Klidjoni, dhe Klid Film është emri i punës sime: foto dhe video dasmash, fejesash dhe netëve rreth tyre.',
      'Shumica e dasmave zgjasin deri vonë natën, plot valle, familje dhe fishekzjarre. Ne qëndrojmë deri te kënga e fundit, që asnjë moment të mos mungojë nga historia juaj.',
      'Me ekipin tim fotografojmë dhe filmojmë gjithë ditën me kamerat, objektivat dhe dritat më të fundit. Kur ambienti e lejon, ngremë edhe dronin, që ta shihni vendin ashtu siç nuk e sheh asnjë i ftuar.',
      'Pas dasmës keni galerinë tuaj në këtë faqe. Zgjidhni fotot që doni dhe vendosni për skedarë, printime ose CD.'
    ],
    role: 'Themelues i Klid Film',
    processHeading: 'Si funksionon rezervimi',
    processText: 'Gjithçka bëhet në WhatsApp dhe në këtë faqe. Paguani me para në dorë pasi të keni zgjedhur fotot.',
    stages: [
      {
        when: 'Para dasmës',
        rows: [
          { what: 'Dërgoni datën në WhatsApp', time: 'një mesazh' },
          { what: 'Planifikojmë ditën bashkë', time: 'telefon ose takim' }
        ]
      },
      {
        when: 'Ditën e dasmës',
        rows: [
          { what: 'Përgatitjet dhe ceremonia', time: 'pasdite' },
          { what: 'Festa, vallja e parë dhe torta', time: 'mbrëmje' },
          { what: 'Dron mbi ambientin', time: 'nëse lejohet' }
        ]
      },
      {
        when: 'Pas dasmës',
        rows: [
          { what: 'Hapet galeria juaj private', time: 'online' },
          { what: 'Zgjidhni fotot dhe formatin', time: 'me ritmin tuaj' },
          { what: 'Paguani dhe merrni origjinalet', time: 'në të njëjtën vizitë' }
        ]
      }
    ],
    processFoot: ['Fotot tuaja si skedarë, printime ose CD', 'tuajat përgjithmonë']
  },
  contact: {
    title: 'Flisni me Klidjonin për dasmën tuaj',
    text: 'Mënyra më e shpejtë për të na gjetur është WhatsApp. Na dërgoni datën dhe vendin, dhe ju themi nëse jemi të lirë.',
    action: 'Shkruani në WhatsApp',
    other: 'Mënyra të tjera për të na gjetur',
    phone: 'Telefon'
  }
}

const it: Dictionary = {
  meta: {
    title: 'Klid Film | Foto e video di matrimonio in Albania',
    description:
      'Fotografia, video e drone per matrimoni in Albania di Klidjon Gozhina. Guardate gli album e prenotate la data.'
  },
  nav: {
    portfolio: 'Portfolio',
    about: 'Chi sono',
    contact: 'Contatti',
    dashboard: 'Pannello',
    signIn: 'Accedi',
    account: 'Account',
    book: 'Prenota la data',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    language: 'Lingua',
    profile: 'Profilo',
    settings: 'Impostazioni',
    signOut: 'Esci'
  },
  hero: {
    title: 'Foto e video di matrimonio,',
    titleEm: "come l'avete vissuto",
    cta: 'Prenota la data',
    orMessage: 'Oppure scrivete a Klidjon su',
    facts: [
      { top: 'Foto e video', bottom: 'Un team completo' },
      { top: 'Cineprese e droni', bottom: 'Tecnologia più recente' },
      { top: 'File, stampe, CD', bottom: 'Scegliete voi' }
    ],
    note: 'Voi vivete il giorno. Noi lo rendiamo eterno.'
  },
  services: {
    heading: 'Foto, video e drone, con la tecnologia più recente'
  },
  albums: {
    seeAll: 'Vedi tutto il portfolio',
    groups: {
      weddings: {
        name: 'Matrimoni',
        points: ["Dalla preparazione all'ultimo ballo", 'Un team di fotografi e videomaker', 'File, stampe o CD']
      },
      engagements: {
        name: 'Fidanzamenti',
        points: ['Feste di fidanzamento', 'Ritratti di coppia', 'Foto e video']
      },
      events: {
        name: 'Eventi',
        points: ['Compleanni, battesimi e feste', 'Foto e video', 'Drone quando il luogo lo permette']
      },
      videoclips: {
        name: 'Videoclip',
        points: ['Videoclip musicali', 'Film di matrimonio e promo', 'Girati e montati da Klidjon']
      }
    },
    soon: 'Nuovi lavori in arrivo.'
  },
  faq: {
    heading: 'Domande',
    items: [
      {
        q: 'Come prenoto?',
        a: 'Inviate su WhatsApp il vostro nome e la data del matrimonio. Klidjon vi dice se è libero e cosa include la giornata.'
      },
      {
        q: 'Fate anche video?',
        a: 'Sì. Il nostro team si occupa insieme di foto, video e drone, con le attrezzature più recenti, così organizzate tutto con noi.'
      },
      { q: 'Quando si paga?', a: 'In contanti, dopo aver scelto le foto.' },
      { q: 'Come ricevo le foto?', a: 'Come file, stampate o su CD. Gli originali restano vostri.' }
    ]
  },
  booking: {
    heading: 'Prenota la data',
    message: 'Ciao Klidjon, sono {name}. Sei libero il {date} per un matrimonio?',
    yourName: '[il vostro nome]',
    yourDate: '[la vostra data]',
    nameLabel: 'Il vostro nome',
    dateLabel: 'Data del matrimonio',
    send: 'Invia su WhatsApp',
    orCall: 'Oppure chiamate il'
  },
  footer: {
    line: 'Un giorno, vostro per sempre.',
    phone: 'Telefono e WhatsApp',
    instagram: 'Instagram'
  },
  portfolio: {
    title: 'Matrimoni, fidanzamenti, eventi',
    text: "Foto e video di Klidjon Gozhina da matrimoni, fidanzamenti ed eventi in tutta l'Albania, oltre a videoclip.",
    action: 'Prenota la data',
    all: 'Tutti',
    filter: 'Filtra il portfolio',
    empty: 'Questo album non esiste. Scegliete uno degli album qui sopra.'
  },
  about: {
    title: 'Conoscete Klidjon Gozhina',
    text: 'Il team dietro Klid Film, e come si lavora con noi dal primo messaggio alle vostre foto.',
    action: 'Prenota la data',
    letterHeading: 'Chi è Klidjon',
    letter: [
      'Sono Klidjon, e Klid Film è il nome del mio lavoro: foto e video di matrimoni, fidanzamenti e delle notti che li accompagnano.',
      "La maggior parte dei matrimoni dura fino a notte fonda, tra balli, famiglia e scintille. Restiamo fino all'ultima canzone, così nessun momento manca alla vostra storia.",
      'Con il mio team fotografiamo e filmiamo tutta la giornata con fotocamere, obiettivi e luci di ultima generazione. Quando la location lo permette, facciamo volare anche il drone, così vedete il luogo come nessun ospite lo vede.',
      'Dopo il matrimonio avete una galleria privata su questo sito. Scegliete le foto che volete e decidete tra file, stampe o CD.'
    ],
    role: 'Fondatore di Klid Film',
    processHeading: 'Come funziona la prenotazione',
    processText: 'Tutto avviene su WhatsApp e su questo sito. Pagate in contanti dopo aver scelto le foto.',
    stages: [
      {
        when: 'Prima del matrimonio',
        rows: [
          { what: 'Inviate la data su WhatsApp', time: 'un messaggio' },
          { what: 'Organizziamo la giornata insieme', time: 'chiamata o incontro' }
        ]
      },
      {
        when: 'Il giorno del matrimonio',
        rows: [
          { what: 'Preparazione e cerimonia', time: 'pomeriggio' },
          { what: 'Festa, primo ballo e torta', time: 'sera' },
          { what: 'Drone sulla location', time: 'se consentito' }
        ]
      },
      {
        when: 'Dopo il matrimonio',
        rows: [
          { what: 'Si apre la vostra galleria privata', time: 'online' },
          { what: 'Scegliete foto e formato', time: 'con calma' },
          { what: 'Pagate e ricevete gli originali', time: 'nella stessa visita' }
        ]
      }
    ],
    processFoot: ['Le vostre foto come file, stampe o CD', 'vostre per sempre']
  },
  contact: {
    title: 'Parlate con Klidjon del vostro matrimonio',
    text: 'WhatsApp è il modo più veloce per raggiungerci. Mandateci la data e il luogo, e vi diciamo se siamo liberi.',
    action: 'Scrivete su WhatsApp',
    other: 'Altri modi per contattarci',
    phone: 'Telefono'
  }
}

const dictionaries: Record<Locale, Dictionary> = { sq, it, en }

export const getDictionary = (locale: Locale) => dictionaries[locale]

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale)
