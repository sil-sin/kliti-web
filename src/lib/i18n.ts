export const locales = ['sq', 'en', 'it'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'sq'

export const dateLocales: Record<Locale, string> = {
  sq: 'sq-AL',
  it: 'it-IT',
  en: 'en-GB'
}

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
    signIn: 'Client gallery',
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
    title: 'You live the day. We make it last forever.',
    lead: 'Wedding photo and film across Albania.',
    cta: 'Book your date',
    orMessage: 'Or message Klidjon on'
  },
  services: {
    heading: 'Photo, film and drone, with the latest gear',
    text: 'A full team of photographers and videographers, with cinema cameras and drones. You choose files, prints or a CD.'
  },
  albums: {
    seeAll: 'See the whole portfolio',
    groups: {
      weddings: {
        name: 'Weddings',
        points: [
          'From getting ready to the last dance',
          'A team of photographers and videographers',
          'Files, prints or a CD'
        ]
      },
      engagements: {
        name: 'Engagements',
        points: [
          'Engagement parties',
          'Portraits of the two of you',
          'Photo and film'
        ]
      },
      events: {
        name: 'Events',
        points: [
          'Birthdays, baptisms and parties',
          'Photo and film',
          'Drone when the place allows it'
        ]
      },
      videoclips: {
        name: 'Videoclips',
        points: [
          'Music videos',
          'Wedding films and promos',
          'Filmed and edited by Klidjon'
        ]
      }
    },
    soon: 'New work is on the way.',
    count: '{n} photos'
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
      {
        q: 'How do I receive my photos?',
        a: 'As files, as prints or on a CD. The originals are yours to keep.'
      }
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
    processText:
      'Everything happens on WhatsApp and on this site. You pay in cash once you have chosen your photos.',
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
  },
  admin: {
    title: 'Clients',
    empty: 'No clients yet',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    signedUp: 'Signed up',
    gallery: 'Gallery',
    order: 'Order',
    actions: 'Actions',
    noGallery: 'No gallery',
    noOrder: 'No order',
    processing: 'Processing {done}/{total}',
    ready: 'Ready',
    failed: 'Failed',
    orderSelected: 'Selected',
    orderPaid: 'Paid',
    orderMoved: 'In Selected – share the link',
    orderDelivered: 'Delivered',
    orderFailed: 'Failed',
    linkFolder: 'Link folder',
    linkFolderFor: 'Link folder for {name}',
    retryPreviews: 'Retry previews',
    notePreparing: 'Making previews…',
    noteWaiting: 'Waiting for the client to pick photos',
    noteDelivering: 'Delivering…',
    retryPreviewsFor: 'Retry failed previews for {name}',
    retrying: 'Retrying…',
    retryError: 'Retry failed. Try again.',
    linkTitle: 'Link a Mega folder',
    search: 'Filter folders',
    searching: 'Loading folders…',
    noResults: 'No folders found',
    searchError: 'Could not load folders. Close and try again.',
    images: '{count} images',
    close: 'Close',
    linkError: 'Linking failed. Try again.',
    markPaid: 'Mark paid',
    markPaidFor: 'Mark order of {name} as paid',
    resetOrder: 'Reset order',
    resetOrderFor: 'Reset order of {name}',
    retryDelivery: 'Retry delivery',
    retryDeliveryFor: 'Retry delivery for {name}',
    deliveryLinkFor: 'Mega link of the Selected folder for {name}',
    deliver: 'Deliver',
    copyLink: 'Copy link',
    copyLinkFor: 'Copy delivery link for {name}',
    copied: 'Copied',
    working: 'Working…',
    actionError: 'Action failed. Try again.'
  },
  gallery: {
    title: 'Your gallery',
    notReady: 'Your gallery is not ready yet.',
    processing: 'Your photos are being prepared. We will email you.',
    failed:
      'Something went wrong while preparing your photos. Klidi will contact you.',
    selected:
      'Pay Klidi by cash or bank transfer. You will get the download link by email once paid.',
    paid: 'Payment received. Your photos are being delivered and you will get the download link by email.',
    delivered: 'Your photos are ready.',
    download: 'Download your photos',
    zipNote: 'On the Mega page you can download everything as a zip.',
    noPhotos: 'There are no photos to choose from yet.',
    selectedCount: '{n} selected',
    format: 'Format',
    digital: 'Digital',
    print: 'Print',
    cd: 'CD',
    submit: 'Submit',
    submitting: 'Sending…',
    toggle: 'Select photo {name}',
    profileLink: 'Open my gallery',
    select: 'Select',
    selectedOne: 'Selected',
    open: 'Open photo {name}',
    welcome: 'Welcome, {name}',
    tabs: 'Gallery sections',
    tabPreviews: 'Previews',
    tabPhotos: 'Your photos',
    emptyTitle: 'Your photos are on the way',
    emptySteps: [
      'Klidi edits your photos.',
      'They appear here as previews with his logo.',
      'You choose your favourites and pay Klidi.',
      'You get the full-quality photos by email.'
    ],
    emptyNote: 'We will email you as soon as your gallery is ready.',
    moreTitle: 'Want more photos?',
    moreText:
      'Choose more from your previews and send them. The previews are available until {date}.',
    allBought: 'You already have every photo in this gallery.',
    expired:
      'The previews are no longer available. To get more photos, contact Klidi.',
    verifyTitle: 'Verify your email',
    verifyText: 'Open the link we sent to {email}.',
    verifyResend: 'Send the link again',
    verifySent: 'Sent. Check your inbox.',
    verifyError: 'Sending failed. Try again.',
    errors: {
      empty: 'Select at least one photo.',
      unknown_photo:
        'One of the photos is not available. Reload the page and try again.',
      duplicate: 'A photo was selected twice. Reload the page and try again.',
      not_ready: 'Your gallery is not ready yet.',
      already_ordered: 'You already sent your selection.',
      forbidden: 'This gallery is not yours.',
      generic: 'Sending failed. Try again.',
      already_bought:
        'Some of these photos are already yours. Reload the page and try again.',
      expired: 'The previews are no longer available.'
    }
  },
  lightbox: {
    dialog: 'Photo viewer',
    open: 'Open photo: {alt}',
    close: 'Close',
    previous: 'Previous photo',
    next: 'Next photo',
    counter: '{i} / {n}'
  },
  loading: 'Loading…',
  settings: {
    title: 'Account settings',
    email: 'Email address',
    requestChange: 'Request change',
    emailNote: 'Klidi approves email changes, to keep your account safe.',
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone number',
    address: 'Address',
    social: 'Social media',
    instagram: 'Instagram username',
    facebook: 'Facebook profile link',
    save: 'Save changes',
    saving: 'Saving…',
    saved: 'Profile saved.',
    saveError: 'Saving failed. Try again.',
    delete: 'Delete account',
    deleteTitle: 'Are you sure?',
    deleteText:
      'This deletes your account, your gallery and all your data. You cannot undo it.',
    deleteConfirm: 'Type {word} to confirm:',
    deleteButton: 'Yes, delete my account',
    deleting: 'Deleting…',
    deleteError: 'Deleting failed. Try again.',
    cancel: 'Cancel',
    changeTitle: 'Request an email change',
    changeText: 'Enter your new email address. Klidi will review the request.',
    currentEmail: 'Current email',
    newEmail: 'New email address',
    submit: 'Send request',
    submitting: 'Sending…',
    changeSent: 'Request sent. Klidi will review it.',
    changeError: 'Sending failed. Try again.'
  },
  validation: {
    required: 'This field is required.',
    nameShort: 'Use at least 2 characters.',
    tooLong: 'This is too long.',
    phone: 'Enter a valid phone number, for example +355691234567.',
    email: 'Enter a valid email address.',
    deleteWord: 'Type DELETE to confirm.'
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
    signIn: 'Galeria juaj',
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
    title: 'Ju e jetoni ditën. Ne e bëjmë të përjetshme.',
    lead: 'Foto dhe video dasmash në gjithë Shqipërinë.',
    cta: 'Rezervo datën',
    orMessage: 'Ose i shkruani Klidjonit në'
  },
  services: {
    heading: 'Foto, video dhe dron, me teknologjinë më të fundit',
    text: 'Një ekip i plotë fotografësh dhe videografësh, me kamera kinematografike dhe dronë. Ju zgjidhni skedarë, printime ose CD.'
  },
  albums: {
    seeAll: 'Shikoni gjithë portofolin',
    groups: {
      weddings: {
        name: 'Dasma',
        points: [
          'Nga përgatitjet deri te vallja e fundit',
          'Ekip fotografësh dhe videografësh',
          'Skedarë, printime ose CD'
        ]
      },
      engagements: {
        name: 'Fejesa',
        points: ['Festa fejese', 'Portrete të të dyve', 'Foto dhe video']
      },
      events: {
        name: 'Evente',
        points: [
          'Ditëlindje, pagëzime dhe festa',
          'Foto dhe video',
          'Dron kur vendi e lejon'
        ]
      },
      videoclips: {
        name: 'Videoklipe',
        points: [
          'Videoklipe muzikore',
          'Filma dasme dhe promo',
          'Xhiruar dhe montuar nga Klidjoni'
        ]
      }
    },
    soon: 'Punë të reja po vijnë së shpejti.',
    count: '{n} foto'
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
      {
        q: 'Si i marr fotot?',
        a: 'Si skedarë, të printuara ose në CD. Origjinalet mbeten tuajat.'
      }
    ]
  },
  booking: {
    heading: 'Rezervoni datën',
    message:
      'Përshëndetje Klidjon, jam {name}. A jeni i lirë më {date} për një dasmë?',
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
    processText:
      'Gjithçka bëhet në WhatsApp dhe në këtë faqe. Paguani me para në dorë pasi të keni zgjedhur fotot.',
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
          {
            what: 'Paguani dhe merrni origjinalet',
            time: 'në të njëjtën vizitë'
          }
        ]
      }
    ],
    processFoot: [
      'Fotot tuaja si skedarë, printime ose CD',
      'tuajat përgjithmonë'
    ]
  },
  contact: {
    title: 'Flisni me Klidjonin për dasmën tuaj',
    text: 'Mënyra më e shpejtë për të na gjetur është WhatsApp. Na dërgoni datën dhe vendin, dhe ju themi nëse jemi të lirë.',
    action: 'Shkruani në WhatsApp',
    other: 'Mënyra të tjera për të na gjetur',
    phone: 'Telefon'
  },
  admin: {
    title: 'Klientët',
    empty: 'Ende pa klientë',
    name: 'Emri',
    email: 'Email',
    phone: 'Telefoni',
    signedUp: 'Regjistruar',
    gallery: 'Galeria',
    order: 'Porosia',
    actions: 'Veprime',
    noGallery: 'Pa galeri',
    noOrder: 'Pa porosi',
    processing: 'Në përgatitje {done}/{total}',
    ready: 'Gati',
    failed: 'Dështoi',
    orderSelected: 'E zgjedhur',
    orderPaid: 'E paguar',
    orderMoved: 'Në Selected – ndani lidhjen',
    orderDelivered: 'E dorëzuar',
    orderFailed: 'Dështoi',
    linkFolder: 'Lidh dosjen',
    linkFolderFor: 'Lidh dosjen për {name}',
    retryPreviews: 'Riprovo pamjet',
    notePreparing: 'Po përgatiten pamjet…',
    noteWaiting: 'Në pritje të zgjedhjes së klientit',
    noteDelivering: 'Po dorëzohet…',
    retryPreviewsFor: 'Provo përsëri pamjet e dështuara për {name}',
    retrying: 'Po riprovohet…',
    retryError: 'Provimi dështoi. Provoni përsëri.',
    linkTitle: 'Lidh një dosje Mega',
    search: 'Filtro dosjet',
    searching: 'Po ngarkohen dosjet…',
    noResults: 'Nuk u gjet asnjë dosje',
    searchError: 'Dosjet nuk u ngarkuan. Mbylleni dhe provoni përsëri.',
    images: '{count} foto',
    close: 'Mbyll',
    linkError: 'Lidhja dështoi. Provoni përsëri.',
    markPaid: 'Shëno të paguar',
    markPaidFor: 'Shëno të paguar porosinë e {name}',
    resetOrder: 'Rivendos',
    resetOrderFor: 'Rivendos porosinë e {name}',
    retryDelivery: 'Riprovo dorëzimin',
    retryDeliveryFor: 'Provo përsëri dorëzimin për {name}',
    deliveryLinkFor: 'Lidhja Mega e dosjes Selected për {name}',
    deliver: 'Dorëzo',
    copyLink: 'Kopjo lidhjen',
    copyLinkFor: 'Kopjo lidhjen e dorëzimit për {name}',
    copied: 'U kopjua',
    working: 'Po punohet…',
    actionError: 'Veprimi dështoi. Provoni përsëri.'
  },
  gallery: {
    title: 'Galeria juaj',
    notReady: 'Galeria juaj nuk është gati ende.',
    processing: 'Fotot tuaja po përgatiten. Do t’ju njoftojmë me email.',
    failed:
      'Diçka shkoi keq gjatë përgatitjes së fotove. Klidi do t’ju kontaktojë.',
    selected:
      'Paguani Klidin me para në dorë ose me transfertë bankare. Lidhjen e shkarkimit do ta merrni me email sapo të paguani.',
    paid: 'Pagesa u pranua. Fotot po dorëzohen dhe lidhjen e shkarkimit do ta merrni me email.',
    delivered: 'Fotot tuaja janë gati.',
    download: 'Shkarkoni fotot',
    zipNote: 'Në faqen e Mega mund t’i shkarkoni të gjitha si zip.',
    noPhotos: 'Nuk ka ende foto për të zgjedhur.',
    selectedCount: '{n} të zgjedhura',
    format: 'Formati',
    digital: 'Dixhital',
    print: 'Printim',
    cd: 'CD',
    submit: 'Dërgo',
    submitting: 'Po dërgohet…',
    toggle: 'Zgjidh foton {name}',
    profileLink: 'Hap galerinë time',
    select: 'Zgjidh',
    selectedOne: 'E zgjedhur',
    open: 'Hap foton {name}',
    welcome: 'Mirë se vini, {name}',
    tabs: 'Seksionet e galerisë',
    tabPreviews: 'Pamjet',
    tabPhotos: 'Fotot tuaja',
    emptyTitle: 'Fotot tuaja janë rrugës',
    emptySteps: [
      'Klidi përpunon fotot tuaja.',
      'Ato shfaqen këtu si pamje me logon e tij.',
      'Ju zgjidhni të preferuarat dhe i paguani Klidit.',
      'Ju merrni fotot në cilësi të plotë me email.'
    ],
    emptyNote: 'Do t’ju njoftojmë me email sapo galeria të jetë gati.',
    moreTitle: 'Doni më shumë foto?',
    moreText:
      'Zgjidhni të tjera nga pamjet dhe dërgojini. Pamjet janë të disponueshme deri më {date}.',
    allBought: 'I keni tashmë të gjitha fotot e kësaj galerie.',
    expired:
      'Pamjet nuk janë më të disponueshme. Për më shumë foto, kontaktoni Klidin.',
    verifyTitle: 'Verifikoni email-in',
    verifyText: 'Hapni lidhjen që dërguam te {email}.',
    verifyResend: 'Dërgo lidhjen përsëri',
    verifySent: 'U dërgua. Kontrolloni email-in.',
    verifyError: 'Dërgimi dështoi. Provoni përsëri.',
    errors: {
      empty: 'Zgjidhni të paktën një foto.',
      unknown_photo:
        'Një nga fotot nuk është e disponueshme. Rifreskoni faqen dhe provoni përsëri.',
      duplicate:
        'Një foto u zgjodh dy herë. Rifreskoni faqen dhe provoni përsëri.',
      not_ready: 'Galeria juaj nuk është gati ende.',
      already_ordered: 'E keni dërguar tashmë zgjedhjen.',
      forbidden: 'Kjo galeri nuk është e juaja.',
      generic: 'Dërgimi dështoi. Provoni përsëri.',
      already_bought:
        'Disa nga këto foto janë tashmë tuajat. Rifreskoni faqen dhe provoni përsëri.',
      expired: 'Pamjet nuk janë më të disponueshme.'
    }
  },
  lightbox: {
    dialog: 'Shikuesi i fotove',
    open: 'Hap foton: {alt}',
    close: 'Mbyll',
    previous: 'Foto e mëparshme',
    next: 'Foto tjetër',
    counter: '{i} / {n}'
  },
  loading: 'Duke u ngarkuar…',
  settings: {
    title: 'Cilësimet e llogarisë',
    email: 'Adresa e email-it',
    requestChange: 'Kërko ndryshim',
    emailNote:
      'Ndryshimet e email-it i miraton Klidi, për sigurinë e llogarisë.',
    firstName: 'Emri',
    lastName: 'Mbiemri',
    phone: 'Numri i telefonit',
    address: 'Adresa',
    social: 'Rrjetet sociale',
    instagram: 'Përdoruesi në Instagram',
    facebook: 'Lidhja e profilit në Facebook',
    save: 'Ruaj ndryshimet',
    saving: 'Po ruhet…',
    saved: 'Profili u ruajt.',
    saveError: 'Ruajtja dështoi. Provoni përsëri.',
    delete: 'Fshi llogarinë',
    deleteTitle: 'Jeni të sigurt?',
    deleteText:
      'Kjo fshin llogarinë, galerinë dhe të gjitha të dhënat tuaja. Nuk mund ta zhbëni.',
    deleteConfirm: 'Shkruani {word} për ta konfirmuar:',
    deleteButton: 'Po, fshije llogarinë',
    deleting: 'Po fshihet…',
    deleteError: 'Fshirja dështoi. Provoni përsëri.',
    cancel: 'Anulo',
    changeTitle: 'Kërkoni ndryshimin e email-it',
    changeText: 'Shkruani email-in e ri. Klidi do ta shqyrtojë kërkesën.',
    currentEmail: 'Email-i aktual',
    newEmail: 'Email-i i ri',
    submit: 'Dërgo kërkesën',
    submitting: 'Po dërgohet…',
    changeSent: 'Kërkesa u dërgua. Klidi do ta shqyrtojë.',
    changeError: 'Dërgimi dështoi. Provoni përsëri.'
  },
  validation: {
    required: 'Kjo fushë është e detyrueshme.',
    nameShort: 'Përdorni të paktën 2 shkronja.',
    tooLong: 'Është shumë e gjatë.',
    phone: 'Shkruani një numër të vlefshëm, p.sh. +355691234567.',
    email: 'Shkruani një email të vlefshëm.',
    deleteWord: 'Shkruani DELETE për ta konfirmuar.'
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
    signIn: 'La vostra galleria',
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
    title: 'Voi vivete il giorno. Noi lo rendiamo eterno.',
    lead: "Foto e video di matrimonio in tutta l'Albania.",
    cta: 'Prenota la data',
    orMessage: 'Oppure scrivete a Klidjon su'
  },
  services: {
    heading: 'Foto, video e drone, con la tecnologia più recente',
    text: 'Un team completo di fotografi e videomaker, con cineprese e droni. Scegliete voi tra file, stampe o CD.'
  },
  albums: {
    seeAll: 'Vedi tutto il portfolio',
    groups: {
      weddings: {
        name: 'Matrimoni',
        points: [
          "Dalla preparazione all'ultimo ballo",
          'Un team di fotografi e videomaker',
          'File, stampe o CD'
        ]
      },
      engagements: {
        name: 'Fidanzamenti',
        points: ['Feste di fidanzamento', 'Ritratti di coppia', 'Foto e video']
      },
      events: {
        name: 'Eventi',
        points: [
          'Compleanni, battesimi e feste',
          'Foto e video',
          'Drone quando il luogo lo permette'
        ]
      },
      videoclips: {
        name: 'Videoclip',
        points: [
          'Videoclip musicali',
          'Film di matrimonio e promo',
          'Girati e montati da Klidjon'
        ]
      }
    },
    soon: 'Nuovi lavori in arrivo.',
    count: '{n} foto'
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
      {
        q: 'Come ricevo le foto?',
        a: 'Come file, stampate o su CD. Gli originali restano vostri.'
      }
    ]
  },
  booking: {
    heading: 'Prenota la data',
    message:
      'Ciao Klidjon, sono {name}. Sei libero il {date} per un matrimonio?',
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
    processText:
      'Tutto avviene su WhatsApp e su questo sito. Pagate in contanti dopo aver scelto le foto.',
    stages: [
      {
        when: 'Prima del matrimonio',
        rows: [
          { what: 'Inviate la data su WhatsApp', time: 'un messaggio' },
          {
            what: 'Organizziamo la giornata insieme',
            time: 'chiamata o incontro'
          }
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
          {
            what: 'Pagate e ricevete gli originali',
            time: 'nella stessa visita'
          }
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
  },
  admin: {
    title: 'Clienti',
    empty: 'Ancora nessun cliente',
    name: 'Nome',
    email: 'Email',
    phone: 'Telefono',
    signedUp: 'Iscritto il',
    gallery: 'Galleria',
    order: 'Ordine',
    actions: 'Azioni',
    noGallery: 'Nessuna galleria',
    noOrder: 'Nessun ordine',
    processing: 'In preparazione {done}/{total}',
    ready: 'Pronta',
    failed: 'Fallita',
    orderSelected: 'Selezionato',
    orderPaid: 'Pagato',
    orderMoved: 'In Selected – condividi il link',
    orderDelivered: 'Consegnato',
    orderFailed: 'Fallito',
    linkFolder: 'Collega cartella',
    linkFolderFor: 'Collega cartella per {name}',
    retryPreviews: 'Riprova anteprime',
    notePreparing: 'Preparazione anteprime…',
    noteWaiting: 'In attesa della scelta del cliente',
    noteDelivering: 'Consegna in corso…',
    retryPreviewsFor: 'Riprova le anteprime fallite per {name}',
    retrying: 'Nuovo tentativo…',
    retryError: 'Tentativo fallito. Riprovate.',
    linkTitle: 'Collega una cartella Mega',
    search: 'Filtra cartelle',
    searching: 'Caricamento cartelle…',
    noResults: 'Nessuna cartella trovata',
    searchError: 'Impossibile caricare le cartelle. Chiudete e riprovate.',
    images: '{count} foto',
    close: 'Chiudi',
    linkError: 'Collegamento fallito. Riprovate.',
    markPaid: 'Segna pagato',
    markPaidFor: 'Segna come pagato l’ordine di {name}',
    resetOrder: 'Reimposta',
    resetOrderFor: 'Reimposta l’ordine di {name}',
    retryDelivery: 'Riprova consegna',
    retryDeliveryFor: 'Riprova la consegna per {name}',
    deliveryLinkFor: 'Link Mega della cartella Selected per {name}',
    deliver: 'Consegna',
    copyLink: 'Copia link',
    copyLinkFor: 'Copia il link di consegna per {name}',
    copied: 'Copiato',
    working: 'In corso…',
    actionError: 'Azione fallita. Riprovate.'
  },
  gallery: {
    title: 'La vostra galleria',
    notReady: 'La vostra galleria non è ancora pronta.',
    processing: 'Le vostre foto sono in preparazione. Vi avviseremo via email.',
    failed:
      'Qualcosa è andato storto nella preparazione delle foto. Klidi vi contatterà.',
    selected:
      'Pagate Klidi in contanti o con bonifico. Riceverete il link per il download via email appena pagato.',
    paid: 'Pagamento ricevuto. Le foto sono in consegna e riceverete il link per il download via email.',
    delivered: 'Le vostre foto sono pronte.',
    download: 'Scarica le foto',
    zipNote: 'Nella pagina di Mega potete scaricare tutto come zip.',
    noPhotos: 'Non ci sono ancora foto da scegliere.',
    selectedCount: '{n} selezionate',
    format: 'Formato',
    digital: 'Digitale',
    print: 'Stampa',
    cd: 'CD',
    submit: 'Invia',
    submitting: 'Invio in corso…',
    toggle: 'Seleziona la foto {name}',
    profileLink: 'Apri la mia galleria',
    select: 'Seleziona',
    selectedOne: 'Selezionata',
    open: 'Apri la foto {name}',
    welcome: 'Ciao, {name}',
    tabs: 'Sezioni della galleria',
    tabPreviews: 'Anteprime',
    tabPhotos: 'Le vostre foto',
    emptyTitle: 'Le vostre foto stanno arrivando',
    emptySteps: [
      'Klidi ritocca le vostre foto.',
      'Appaiono qui come anteprime con il suo logo.',
      'Scegliete le preferite e pagate Klidi.',
      'Ricevete le foto in qualità piena via email.'
    ],
    emptyNote: 'Vi scriveremo appena la galleria sarà pronta.',
    moreTitle: 'Volete altre foto?',
    moreText:
      'Sceglietene altre dalle anteprime e inviatele. Le anteprime sono disponibili fino al {date}.',
    allBought: 'Avete già tutte le foto di questa galleria.',
    expired:
      'Le anteprime non sono più disponibili. Per altre foto, contattate Klidi.',
    verifyTitle: 'Verificate la vostra email',
    verifyText: 'Aprite il link che abbiamo inviato a {email}.',
    verifyResend: 'Invia di nuovo il link',
    verifySent: 'Inviato. Controllate la posta.',
    verifyError: 'Invio non riuscito. Riprovate.',
    errors: {
      empty: 'Selezionate almeno una foto.',
      unknown_photo:
        'Una delle foto non è disponibile. Ricaricate la pagina e riprovate.',
      duplicate:
        'Una foto è stata selezionata due volte. Ricaricate la pagina e riprovate.',
      not_ready: 'La vostra galleria non è ancora pronta.',
      already_ordered: 'Avete già inviato la selezione.',
      forbidden: 'Questa galleria non è vostra.',
      generic: 'Invio fallito. Riprovate.',
      already_bought:
        'Alcune di queste foto sono già vostre. Ricaricate la pagina e riprovate.',
      expired: 'Le anteprime non sono più disponibili.'
    }
  },
  lightbox: {
    dialog: 'Visualizzatore di foto',
    open: 'Apri la foto: {alt}',
    close: 'Chiudi',
    previous: 'Foto precedente',
    next: 'Foto successiva',
    counter: '{i} / {n}'
  },
  loading: 'Caricamento…',
  settings: {
    title: 'Impostazioni account',
    email: 'Indirizzo email',
    requestChange: 'Richiedi modifica',
    emailNote:
      'Klidi approva le modifiche dell’email, per la sicurezza dell’account.',
    firstName: 'Nome',
    lastName: 'Cognome',
    phone: 'Numero di telefono',
    address: 'Indirizzo',
    social: 'Social',
    instagram: 'Nome utente Instagram',
    facebook: 'Link al profilo Facebook',
    save: 'Salva modifiche',
    saving: 'Salvataggio…',
    saved: 'Profilo salvato.',
    saveError: 'Salvataggio non riuscito. Riprovate.',
    delete: 'Elimina account',
    deleteTitle: 'Siete sicuri?',
    deleteText:
      'Questo elimina il vostro account, la galleria e tutti i vostri dati. Non si può annullare.',
    deleteConfirm: 'Scrivete {word} per confermare:',
    deleteButton: 'Sì, elimina il mio account',
    deleting: 'Eliminazione…',
    deleteError: 'Eliminazione non riuscita. Riprovate.',
    cancel: 'Annulla',
    changeTitle: 'Richiedi la modifica dell’email',
    changeText:
      'Inserite il nuovo indirizzo email. Klidi esaminerà la richiesta.',
    currentEmail: 'Email attuale',
    newEmail: 'Nuovo indirizzo email',
    submit: 'Invia richiesta',
    submitting: 'Invio…',
    changeSent: 'Richiesta inviata. Klidi la esaminerà.',
    changeError: 'Invio non riuscito. Riprovate.'
  },
  validation: {
    required: 'Campo obbligatorio.',
    nameShort: 'Usate almeno 2 caratteri.',
    tooLong: 'Testo troppo lungo.',
    phone: 'Inserite un numero valido, ad esempio +355691234567.',
    email: 'Inserite un’email valida.',
    deleteWord: 'Scrivete DELETE per confermare.'
  }
}

const dictionaries: Record<Locale, Dictionary> = { sq, it, en }

export const getDictionary = (locale: Locale) => dictionaries[locale]

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale)
