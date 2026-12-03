// English content. Product data, prices and services come from the Velora+
// marketing plan (Group F2). Haizea specifications are design targets to be
// validated in testing.
export default {
  meta: {
    site: 'Velora',
    description: 'Velora: urban and folding e-bikes, mountain and city bikes, and the Velora+ Care, Team and Free services. A local Velora workshop, repair or replacement within 48 hours, theft cover and one known monthly price.',
    titles: {
      home: 'Velora · Haizea, the urban e-bike that keeps you riding',
      haizea: 'Haizea · urban e-bike · Velora',
      tech: 'Design and technology · Velora',
      plus: 'Velora+ services · Care, Team and Free',
      gallery: 'Gallery · Velora',
      brand: 'Our brand · Velora',
      contact: 'Contact and test ride · Velora',
      business: 'Employers · Velora+ Team and Ley 9/2025',
      strategy: 'Marketing strategy · Velora',
      privacy: 'Privacy · Velora',
      ebikes: 'Velora e-bikes · Haizea, Bare, Tximista and Oinaztu',
      bare: 'Bare · premium urban e-bike · Velora',
      tximista: 'Tximista · folding e-bike · Velora',
      oinaztu: 'Oinaztu · premium folding e-bike · Velora',
      bikes: 'Mountain and city bikes · Velora'
    }
  },
  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    langLabel: 'Language',
    cta: 'Try Haizea',
    targets: '* Design targets, to be validated in testing.',
    vatIncl: 'VAT included',
    rrp: 'Recommended retail price, VAT included',
    soon: 'Coming soon',
    more: 'Learn more',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    sticky: 'Book a test ride'
  },
  nav: { home: 'Home', ebikes: 'E-bikes', modelsMenu: 'Show e-bike models', allEbikes: 'All e-bikes', haizea: 'Haizea', bare: 'Bare', tximista: 'Tximista', oinaztu: 'Oinaztu', bikes: 'Bikes', tech: 'Technology', plus: 'Velora+', gallery: 'Gallery', brand: 'Our brand', business: 'Business', contact: 'Contact', strategy: 'Marketing strategy' },

  home: {
    rangeE: ['Velora e-bikes', 'Haizea, Bare, Tximista and Oinaztu', 'Urban and folding, with a 250 W motor →'],
    rangeB: ['Velora bikes', 'Mountain and city', 'No motor, at your Velora dealer →'],
    eyebrow: 'New Haizea · urban e-bike',
    title: ['Your 7 km,', 'without the sweat.'],
    lead: 'Haizea is Velora’s urban e-bike. Buy it, rent it or get it through work, and a nearby Velora workshop keeps it on the road.',
    ctaPrimary: 'Discover Haizea',
    ctaSecondary: 'Book a test ride',
    price: '€2,099',
    priceNote: 'Recommended retail price, VAT included',
    careNote: 'Velora+ Care from €29.90 a month',
    stats: [
      ['Motor', '250 W', 'Pedelec, assistance up to 25 km/h'],
      ['Battery', '≈ 500 Wh', 'Removable'],
      ['Range', '80 km*', 'Design target'],
      ['Wheels', '28″', 'Low or mid step frame']
    ],
    promiseEyebrow: 'What we sell',
    promiseTitle: 'We don’t sell technology. We sell peace of mind.',
    promiseLead: 'In the city, people stop riding because of theft, breakdowns and time without their bike. So every Velora+ service rests on four promises written into the contract.',
    promises: [
      ['Your workshop, by name', 'A local Velora workshop looks after your bike. You know who they are and where to find them.'],
      ['Repaired or replaced in 48 h', 'If it can’t be fixed within 48 hours, you get another bike (24 hours on Team Total).'],
      ['Theft covered', 'With the excess stated before you sign. No small print.'],
      ['One known price', 'You pay a fixed monthly price. No surprises.']
    ],
    waysEyebrow: 'Three ways to ride',
    waysTitle: 'Buy it, rent it or get it through work.',
    ways: [
      { badge: 'Buy', title: 'Haizea', price: '€2,099', small: 'Recommended retail price, VAT included',
        ticks: ['3-year legal guarantee', 'Lifetime frame warranty for the first owner', 'Free 30-day check', 'Add Velora+ Care from €29.90 a month'],
        link: 'See Haizea', to: 'haizea' },
      { badge: 'For employers', title: 'Velora+ Team', price: '€59.90 + VAT', small: 'per bike a month · 24-month contract',
        ticks: ['Bike, maintenance and parts included', 'Theft and liability cover (€150 excess)', 'HR portal and mobility-plan report', 'Pilot in Bilbao, Madrid and Zaragoza'],
        link: 'Solutions for employers', to: 'plus', featured: true },
      { badge: 'Coming soon', title: 'Velora+ Free', price: '€74.90 a month', small: 'VAT included · 12 months',
        ticks: ['Bike, maintenance and parts included', 'Theft and liability cover (€150 excess)', 'Repair or replacement within 48 h', 'Keep it after 12 months at 30% off'],
        link: 'How it works', to: 'plus' }
    ],
    whyEyebrow: 'Why Velora',
    whyTitle: '25 years of making bikes that last.',
    why: [
      ['Built to be repaired', 'Designed and assembled in the EU from standard parts any Velora workshop can replace.'],
      ['Removable battery', 'Designed for the EU rule that, from February 2027, requires batteries that independent professionals can remove and replace.'],
      ['A workshop nearby', 'We sell through independent specialist dealers, mainly in northern and central Spain.'],
      ['Lifetime frame warranty', 'For the first owner, on top of the 3-year legal guarantee.'],
      ['GPS-ready', 'Haizea comes ready for the tracker, fitted when you take Velora+.'],
      ['A brand that stays', 'Velora has designed, assembled and distributed bicycles for 25 years.']
    ],
    streetEyebrow: 'On the street',
    streetTitle: 'The launch campaign.',
    streetLead: 'Haizea arrives at bus shelters with a simple message: your 7 km, no sweat.',
    streetAlt: 'Haizea poster installed in a city bus shelter (photo mock-up)',
    streetLink: 'See the gallery',
    bandTest: ['Try it on your own route', 'Take a test ride on your own commute, with your Velora workshop.', 'Book a test ride'],
    bandBiz: ['Does your company need a mobility plan?', 'Spain’s Ley 9/2025 requires work centres with more than 200 workers (or 100 per shift) to have a sustainable mobility plan that includes cycling. Velora+ Team puts it into practice.', 'Talk to us']
  },

  haizea: {
    eyebrow: 'Haizea · urban essential',
    title: 'Haizea, a tailwind on every commute.',
    lead: 'In Basque, Haizea means “the wind”. It is our essential urban e-bike: built for the daily ride to work, with everything you need and standard parts any Velora workshop can repair.',
    chips: ['250 W pedelec', 'Removable ≈ 500 Wh battery', 'Up to 80 km*', '28″ wheels'],
    price: '€2,099',
    priceNote: 'Recommended retail price, VAT included',
    ctaTest: 'Book a test ride',
    ctaCare: 'Add Velora+ Care',
    includedTitle: 'When you buy it',
    included: ['3-year legal guarantee', 'Lifetime frame warranty for the first owner', 'Free 30-day check', 'Assembled and handed over by your Velora dealer'],
    specTitle: 'Specifications',
    specs: [
      ['Use', 'Urban, everyday riding'],
      ['Frame and wheels', '28″; low or mid step'],
      ['Motor', '250 W rear hub'],
      ['Assistance', 'Up to 25 km/h (pedelec)'],
      ['Battery and range', '≈ 500 Wh, removable; up to 80 km'],
      ['Drivetrain', '7-speed chain'],
      ['Brakes', 'Hydraulic disc'],
      ['Equipment', 'Integrated lights, mudguards and rack'],
      ['Anti-theft', 'GPS-ready (tracker with Velora+)'],
      ['Price', '€2,099 (recommended retail price, VAT included)']
    ],
    advEyebrow: 'Advantages',
    advTitle: 'What sets it apart.',
    adv: [
      ['Looked after close to home', 'Assembled and serviced by a specialist dealer, not a box left at your door.'],
      ['No trapped parts', 'Standard parts: no repair depends on a spare that only one brand has.'],
      ['Ready for 2027', 'A removable, replaceable battery, as the new EU rule requires.'],
      ['Three ways to have it', 'Buy it, get it through Velora+ Team or, soon, rent it with Velora+ Free.']
    ],
    rangeEyebrow: 'The Velora range',
    rangeTitle: 'Four bikes, two families.',
    rangeLead: 'The names come from Basque: the urban bikes from the air, the folding bikes from lightning.',
    rangeRows: ['Type', 'Frame and wheels', 'Motor', 'Battery and range', 'Drivetrain', 'Price'],
    range: [
      ['Haizea', 'urban essential', 'Urban', '28″; low or mid step', '250 W rear hub', '≈ 500 Wh; 80 km', '7-speed chain', '€2,099'],
      ['Bare', 'urban premium', 'Urban', '28″; low or mid step', '250 W mid-drive up to 80 Nm', '≈ 625 Wh; 100 km', 'Gates belt + Shimano Nexus 5 hub', '€3,199'],
      ['Tximista', 'folding essential', 'Folding', '20″; ≤ 18 kg', '250 W rear hub', '≈ 360 Wh; 50 km', '7-speed chain', '€1,999'],
      ['Oinaztu', 'folding premium', 'Folding', '20″ compact; ≤ 16 kg', '250 W rear hub with torque sensor', '≈ 400 Wh; 55 km', '3-speed internal hub', '€2,499']
    ],
    rangeNote: 'Prices: recommended retail price, VAT included. Removable batteries on every model.'
  },

  tech: {
    eyebrow: 'Design and technology',
    title: 'Simple to ride. Easy to repair.',
    lead: 'Every design decision on Haizea serves one goal: a bike that keeps working every day, and that any Velora workshop can service.',
    features: [
      { view: 'hub', k: '01 · Motor', t: '250 W rear hub motor', p: 'Assistance up to 25 km/h, the legal limit for a pedelec. It is the simplest set-up in the urban range.' },
      { view: 'battery', k: '02 · Battery', t: 'Removable ≈ 500 Wh battery', p: 'Up to 80 km of range (design target). It comes out for charging at home or at the office and is designed for Regulation (EU) 2023/1542, which from 18 February 2027 requires that an independent professional can replace it. Under any Velora+ service, the battery is replaced if it falls below 70% of its capacity.' },
      { view: 'drivetrain', k: '03 · Drivetrain and brakes', t: '7 speeds and hydraulic disc brakes', p: 'Standard components any Velora dealer can adjust or replace. No proprietary parts that leave the bike waiting for a spare.' },
      { view: 'cockpit', k: '04 · Lights and app', t: 'Integrated lights, and a button for when something goes wrong', p: 'Lights, mudguards and rack as standard. With Velora+, the app’s “I have a problem” button books a repair with your workshop or triggers a replacement under written rules.' },
      { view: 'rack', k: '05 · Anti-theft', t: 'GPS-ready', p: 'Haizea comes ready for the GPS tracker, fitted when you take Velora+ Care. Velora+ Team and Free bikes always carry it.' }
    ],
    madeEyebrow: 'How we make it',
    madeTitle: 'Designed and assembled in the EU.',
    madeLead: 'Velora designs and assembles its bikes in the EU from standard, repairable parts. It is the same way of working that has kept us in specialist shops for 25 years.',
    made: [
      ['Standard parts', 'Any Velora workshop can fit and replace them.'],
      ['Lifetime frame warranty', 'For the first owner, on top of the 3-year legal guarantee.'],
      ['A battery you can count on', 'Replaced if it falls below 70% of capacity under any Velora+ service.']
    ]
  },

  plus: {
    eyebrow: 'Velora+ services',
    title: 'The service that keeps your bike on the road.',
    lead: 'Velora+ is Velora’s service layer: a named local workshop, repair or replacement within 48 hours, theft cover and one known monthly price.',
    plans: [
      { id: 'care', badge: 'For Velora owners', title: 'Velora+ Care',
        price: '€29.90 a month', small: 'Haizea and Tximista · €32.90 a month on Bare and Oinaztu · VAT included',
        extra: 'Monthly or annual (pay annually at the price of 10 months).',
        ticks: ['Annual service and repair labour', 'Theft and liability cover (€150 excess)', 'Loan bike if a repair takes over 48 h', 'Battery check and GPS tracker', 'Parts at 20% off'] },
      { id: 'team', badge: 'For employers', title: 'Velora+ Team', featured: true,
        price: '€59.90 + VAT', small: 'per bike a month · Team Total: €74.90 + VAT · €56.90 + VAT from 50 bikes',
        extra: '24-month contract and at least 10 bikes per site. Pilot in Bilbao, Madrid and Zaragoza.',
        ticks: ['Haizea or Tximista, with maintenance and parts included', 'Theft and liability cover (€150 excess)', 'One workplace service day a year', 'HR portal, one invoice and a quarterly report for the mobility plan', 'Team Total: own-damage cover (€50 excess), 24 h replacement, a spare bike on site and two service days'] },
      { id: 'free', badge: 'Coming soon', title: 'Velora+ Free',
        price: '€74.90 a month', small: 'VAT included · 12 months (or €84.90 a month, flexible 3-month term)',
        extra: 'After 12 months you can buy your bike at 70% of its retail price: Haizea €1,469, Tximista €1,399.',
        ticks: ['Haizea or Tximista, with maintenance and parts included', 'Theft and liability cover (€150 excess)', 'Repair or replacement within 48 h', 'Your local Velora workshop'] }
    ],
    upgrades: 'With Velora+ Team, each employee can move up to Bare or Oinaztu for €14.90 or €8.90 + VAT a month, through payroll.',
    stepsEyebrow: 'How it works',
    stepsTitle: 'The moments that matter.',
    steps: [
      ['A test ride on your route', 'You try the bike on your own commute, not round the block.'],
      ['A 15-minute handover', 'You leave with a one-page summary of the fee, the excess and the exit terms.'],
      ['The “I have a problem” button', 'It books a repair with your workshop or triggers a replacement under written rules.'],
      ['Your own workshop', 'A named Velora workshop looks after your bike for the whole contract.']
    ],
    bizEyebrow: 'For employers',
    bizTitle: 'Your mobility plan, in motion.',
    bizLead: 'We start with a mobility-plan diagnostic with HR and a pilot at one site. Staff choose their bike on the portal, the local dealer delivers and services it, and the company receives one invoice and a quarterly report of anonymised trips for its plan.',
    bizCta: 'Request a diagnostic',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['What if my bike is stolen?', 'Theft is covered on every Velora+ service, with a €150 excess you know before you sign. Team Total adds own-damage cover with a €50 excess.'],
      ['What if the repair takes time?', 'If it can’t be repaired within 48 hours, you get another bike (24 hours on Team Total). With Velora+ Care you get a loan bike when a repair takes over 48 hours.'],
      ['Can I keep my Velora+ Free bike?', 'Yes. After 12 months you can buy it at 70% of a new bike’s retail price: €1,469 for Haizea and €1,399 for Tximista.'],
      ['Which bikes does Velora+ Team include?', 'Haizea and Tximista. Each employee can move up to Bare or Oinaztu by paying the difference through payroll.'],
      ['Is an employer-paid bike taxed?', 'An employer-paid bike may count as payment in kind, so each employer confirms its tax treatment.']
    ]
  },

  gallery: {
    eyebrow: 'Gallery',
    title: 'Velora bikes, up close.',
    lead: 'Bikes, e-bikes, Haizea details and the launch campaign. Product images are concept renders and illustrations.',
    filters: { all: 'All', bike: 'Bikes', ebike: 'E-bikes', detail: 'Haizea details', campaign: 'Campaign' },
    items: {
      bateria: 'Removable battery',
      manillar: 'Handlebar and stem',
      transmision: 'Drivetrain and pedals',
      'buje-trasero': 'Rear hub and disc brake',
      portabultos: 'Rack and rear light',
      'freno-delantero': 'Front disc brake',
      side: 'Side view',
      sideDark: 'Side view on Forest',
      hub: 'Rear hub motor',
      battery: 'Removable battery',
      drivetrain: '7-speed drivetrain',
      cockpit: 'Handlebar, display and light',
      rack: 'Rack and rear light',
      montana: 'Mountain bike',
      bidea: 'Bidea · city', egunero: 'Egunero · everyday', errepide: 'Errepide · road', mendi: 'Mendi · mountain',
      bare: 'Bare · premium urban e-bike', tximista: 'Tximista · folding e-bike', oinaztu: 'Oinaztu · premium folding e-bike',
      urbana: 'City bike',
      poster: 'Launch poster',
      street: 'Installed at a bus stop',
      wordmark: 'Horizontal wordmark',
      icon: 'Icon',
      app: 'App icon'
    }
  },

  brand: {
    eyebrow: 'Our brand',
    title: 'A Spanish brand with 25 years on two wheels.',
    lead: 'Velora Mobility, S.L. has spent 25 years designing, assembling and distributing bicycles through independent specialist dealers, mainly in northern and central Spain. Now we bring that way of working to urban electric mobility.',
    whoEyebrow: 'Who we are',
    whoTitle: 'One brand for the bike, one for the service.',
    who: [
      ['Velora', 'Names the bikes (e-bikes and the conventional range) and carries 25 years of trust.'],
      ['Velora+', 'Names only the services: the “+” is the service layer, sold by the same dealers.']
    ],
    propEyebrow: 'Value proposition',
    prop: 'For people who need their bike every working day, and for the employers who want them to ride, Velora is the e-bike you can buy, rent or get through work that keeps you riding without surprises, because a local Velora workshop looks after every bike under written repair-or-replace rules.',
    valuesEyebrow: 'What we stand for',
    values: [
      ['Peace of mind', 'What we sell is not a screen: it is being able to count on your bike.'],
      ['Service quality', 'A named workshop and deadlines written into the contract.'],
      ['Predictable cost', 'One known fee and the excess made clear before you sign.'],
      ['Repairability', 'Standard parts and replaceable batteries.']
    ],
    namesEyebrow: 'Names from the north',
    namesTitle: 'Four Basque names.',
    names: [['Haizea', '“the wind”'], ['Bare', '“calm”'], ['Tximista', '“lightning”'], ['Oinaztu', '“to flash”']]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk.',
    lead: 'Book a Haizea test ride, ask about Velora+ for your company or send us any question. We will put you in touch with your nearest Velora workshop.',
    tabs: { test: 'Book a test ride', biz: 'Employers', info: 'Information' },
    after: ['What happens next', [
      ['We read your message', 'The Velora team reviews it.'],
      ['We assign a workshop', 'The Velora workshop closest to your route.'],
      ['We arrange the test ride', 'On your own commute.']
    ]]
  },

  forms: {
    name: 'Full name', email: 'Email', phone: 'Phone', optional: '(optional)',
    city: 'City', cityOther: 'Other', model: 'Bike you want to try', company: 'Company', staff: 'People at the work centre',
    staffOpts: ['Fewer than 100', '100–200', 'More than 200'],
    message: 'Message', choose: 'Choose an option',
    privacy: 'I have read and accept the', privacyLink: 'privacy policy',
    send: 'Send', sending: 'Sending…',
    errors: { required: 'This field is required.', email: 'Enter a valid email address.', privacy: 'You must accept the privacy policy.' },
    ok: 'Thank you! We have received your message.',
    fail: 'It could not be sent. Please try again later.',
    demo: 'Demo version: the form works, but it is not yet connected to an inbox, so your details have not been sent.'
  },

  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy policy',
    lead: 'The forms on this site are an academic demo: they send and store no data.',
    blocks: [
      ['Controller', 'Velora Mobility, S.L., a fictitious company created for an MBA academic project.'],
      ['What data we process', 'None. The forms check that the fields are filled in correctly and show a confirmation, but they do not send or store any data.'],
      ['In a real version', 'Data would be used only to answer your request, with your consent, and you could exercise your rights of access, rectification, erasure, objection, restriction and portability, and complain to the Spanish Data Protection Agency (AEPD).'],
      ['Cookies', 'This site uses no cookies. It only stores your chosen language in your browser and, during the visit, the path chosen on the home page and the campaign source.']
    ]
  },

  footer: {
    explore: 'Explore', services: 'Services', lang: 'Language',
    care: 'Velora+ Care', team: 'Velora+ Team', free: 'Velora+ Free',
    rights: 'Velora Mobility, S.L.',
    provNote: 'Product images: concept renders and illustrations.',
    strategy: 'Marketing strategy',
    privacy: 'Privacy'
  },


  media: {
    caption: 'Concept render',
    side: 'Concept render of Haizea, a step-through urban e-bike in Forest green with Lime details, mudguards and rear rack, side view',
    bateria: 'Close-up of Haizea’s removable battery in the down tube',
    manillar: 'Close-up of Haizea’s handlebar and stem',
    transmision: 'Close-up of Haizea’s drivetrain and pedals',
    'buje-trasero': 'Close-up of Haizea’s rear hub and disc brake',
    portabultos: 'Close-up of Haizea’s rear rack, mudguard and rear light',
    'freno-delantero': 'Close-up of Haizea’s front hydraulic disc brake',
    montana: 'Concept render of a Velora mountain bike in Forest green, with suspension fork and knobbly tyres, against a concrete wall',
    urbana: 'Concept render of a Velora city bike in Forest green, with flat handlebar and disc brakes, by a white wall',
    illus: 'Concept illustration',
    bidea: 'Illustration of Bidea, a Velora diamond-frame city bike in Forest green with mudguards, lights and tan-wall tyres',
    egunero: 'Illustration of Egunero, a Velora step-through bike in Ivory with rear rack, mudguards and tan-wall tyres',
    errepide: 'Illustration of Errepide, a dark green Velora road bike with drop bars and deep-section rims',
    mendi: 'Illustration of Mendi, a Lime Velora mountain bike with suspension fork and knobbly tyres',
    bare: 'Illustration of Bare, a dark green Velora urban e-bike with mid-step frame, mid-drive motor, belt, mudguards and lights',
    tximista: 'Illustration of Tximista, a 20-inch Velora folding e-bike in Forest green with frame battery and mudguards',
    oinaztu: 'Illustration of Oinaztu, a 20-inch Velora folding e-bike in Ivory with frame battery',
    pending: 'Image coming soon',
    pendingAlt: 'Image of {name} coming soon: there is no render of this model yet'
  },

  paths: {
    eyebrow: 'Choose your path',
    title: 'How will you use Velora?',
    individual: {
      label: 'I ride to work', go: 'Go to Velora+', desc: 'For people who ride every working day.',
      steps: [['Meet Haizea', 'haizea', ''], ['Try it on your route', 'contact', 'tipo=prueba'], ['Choose Velora+ Care or Free', 'plus', '']],
      eyebrow: 'New Haizea · urban e-bike', title: ['Your 7 km,', 'no sweat.'],
      lead: 'Haizea is Velora’s urban e-bike. Buy it, rent it or get it through work, and a nearby Velora workshop keeps it on the road.',
      cta1: ['Discover Haizea', 'haizea', ''], cta2: ['Book a test ride', 'contact', 'tipo=prueba']
    },
    business: {
      label: 'I’m an employer', go: 'Go to Business', desc: 'For HR and mobility managers.',
      steps: [['Mobility plan (Ley 9/2025)', 'business', ''], ['Velora+ Team', 'plus', ''], ['Request a diagnostic', 'contact', 'tipo=empresas']],
      eyebrow: 'Velora+ Team · for employers', title: ['Your mobility plan,', 'in motion.'],
      lead: 'Spain’s Ley 9/2025 requires work centres with more than 200 workers (or 100 per shift) to have a sustainable mobility plan that includes cycling. Velora+ Team provides the bikes, the maintenance and the report.',
      cta1: ['Does the law apply to you?', 'business', ''], cta2: ['Request a diagnostic', 'contact', 'tipo=empresas'],
      price: '€59.90 + VAT', priceNote: 'per bike a month · 24-month contract'
    },
    chosen: 'Selected'
  },

  calc: {
    eyebrow: 'What does your commute cost?',
    title: 'Put numbers on your commute.',
    lead: 'Move the values to compare what your car costs today with Velora+.',
    fields: { km: 'Kilometres a day (round trip)', days: 'Working days a month', fuel: 'Fuel price (€/l)', cons: 'Car consumption (l/100 km)', park: 'Parking a day (€)' },
    assumption: 'team assumption',
    car: 'Your car (fuel and parking)', free: 'Velora+ Free', haizea: 'Haizea + Velora+ Care', soon: 'coming soon',
    perMonth: '/month',
    formulasTitle: 'How we calculate it',
    formulas: [
      'Car = km a day × days a month × consumption ÷ 100 × fuel price + parking × days a month',
      'Velora+ Free = €74.90 a month (VAT included)',
      'Haizea + Care = €2,099 ÷ 36 months + €29.90 = €88.21 a month'
    ],
    note: 'The car cost only includes fuel and parking: it leaves out insurance, maintenance, taxes and depreciation. Spreading Haizea over 36 months, interest-free, is a team assumption, as are the starting values.',
    cta: 'Book a test ride on your route'
  },

  quiz: {
    eyebrow: 'Which Velora is right for me?',
    title: 'Three questions, one recommendation.',
    questions: [
      { id: 'commute', t: 'How do you get to work today?', o: [['car', 'By car'], ['transit', 'By public transport'], ['bike', 'By bike'], ['other', 'Another way']] },
      { id: 'own', t: 'Would you rather own the bike or pay a worry-free fee?', o: [['own', 'I want to own it'], ['fee', 'I’d rather pay monthly'], ['company', 'My employer pays']] },
      { id: 'train', t: 'Do you combine it with a train or the metro?', o: [['yes', 'Yes'], ['no', 'No']] }
    ],
    pending: 'Answer all three questions to see your recommendation.',
    resultEyebrow: 'Your recommendation',
    cta: 'Book a test ride',
    services: { own: 'Velora+ Care', fee: 'Velora+ Free', company: 'Velora+ Team' },
    price: {
      own: { Haizea: '€2,099 + Care €29.90 a month', Tximista: '€1,999 + Care €29.90 a month' },
      fee: '€74.90 a month · coming soon',
      company: '€59.90 + VAT a month · paid by your employer'
    },
    reasons: {
      commute: { car: 'You commute without depending on the car or hunting for parking.', transit: 'You travel at your own pace, not to a timetable.', bike: 'Assistance up to 25 km/h takes the effort out of every day.', other: 'Assistance up to 25 km/h gets you there without the sweat.' },
      bike: { Haizea: 'Haizea: 28″ wheels, with lights, mudguards and rack as standard.', Tximista: 'Tximista: folding, 20″ and up to 18 kg, to take on the train or the metro.' },
      service: { own: 'Velora+ Care: annual service, theft cover (€150 excess) and a loan bike if a repair takes over 48 h.', fee: 'Velora+ Free: maintenance, parts and theft cover included, and you can keep it after 12 months at 30% off.', company: 'Velora+ Team: your employer pays, with maintenance, parts and theft cover included.' }
    }
  },

  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What people ask us before leaving the car at home',
    groups: [
      ['The bike', [
        ['What if it rains, or I’m in work clothes?', 'Haizea comes with mudguards and a rack as standard: no spray, and you carry your things without a backpack.'],
        ['What about hills?', 'The 250 W motor assists you as you pedal, up to 25 km/h.'],
        ['What happens to the battery in winter?', 'It is removable, so you can charge it indoors at home or at the office. Under any Velora+ service it is replaced if it falls below 70% of its capacity.']
      ]],
      ['The service', [
        ['What if the repair takes time?', 'If it can’t be repaired within 48 hours, you get another bike (24 hours on Team Total). With Velora+ Care you get a loan bike when a repair takes over 48 hours.'],
        ['What if my bike is stolen?', 'Theft is covered on every Velora+ service, with a €150 excess you know before you sign. Team Total adds own-damage cover with a €50 excess.'],
        ['Which bikes does Velora+ Team include?', 'Haizea and Tximista. Each employee can move up to Bare or Oinaztu by paying the difference through payroll.']
      ]],
      ['The money', [
        ['What if I move house or change jobs?', 'Velora+ Free has a flexible option at €84.90 a month with a 3-month term, and Velora+ Care can be paid monthly or annually.'],
        ['Can I keep my Velora+ Free bike?', 'Yes. After 12 months you can buy it at 70% of a new bike’s retail price: €1,469 for Haizea and €1,399 for Tximista.'],
        ['Is an employer-paid bike taxed?', 'An employer-paid bike may count as payment in kind, so each employer confirms its tax treatment.']
      ]]
    ]
  },

  waitlist: {
    title: 'Be among the first in your city',
    lead: 'Velora+ Free is coming soon. Leave your email and your city.',
    send: 'Join the list'
  },

  confirm: {
    title: 'Request received (academic demo)',
    lead: 'No data has been sent or stored. In a real version, this is what would happen next:'
  },

  app: {
    label: 'Concept prototype',
    title: 'My bike', bike: 'Haizea',
    battery: 'Battery', lock: 'Lock', lockOn: 'On', gps: 'GPS', gpsReady: 'Ready',
    button: 'I have a problem',
    done: 'Repair booked with your Velora workshop. If it isn’t ready within 48 h, we give you another bike.',
    reset: 'Back'
  },

  business: {
    what: {
      eyebrow: 'What Velora+ Team is',
      title: 'E-bikes for your staff, without running a fleet.',
      paras: [
        'Velora+ Team is Velora’s service for employers: the company pays a monthly fee per bike and its staff ride to work on a Velora e-bike, with maintenance, insurance and service included.',
        'Each person chooses a Haizea or a Tximista on the HR portal and can upgrade to Bare or Oinaztu by paying the difference through payroll. The local Velora dealer delivers the bikes and services them.',
        'We start with a pilot of 20 employers in Bilbao, Madrid and Zaragoza.'
      ]
    },
    plans: [
      { badge: 'Team', name: 'Velora+ Team', price: '€59.90 + VAT', small: 'per bike a month · €56.90 + VAT from 50 bikes',
        ticks: ['Haizea or Tximista, with all maintenance and parts', 'Theft and third-party liability (€150 excess)', 'Repair or replacement within 48 hours', 'One service day a year at the workplace', 'HR portal and a mobility-plan report'] },
      { badge: 'Team Total', name: 'Velora+ Team Total', price: '€74.90 + VAT', small: 'per bike a month · €71.90 + VAT from 50 bikes',
        ticks: ['Everything in Team', 'Own-damage cover (€50 excess)', 'Replacement within 24 hours', 'A spare bike at the workplace', 'Two service days a year'] }
    ],
    plansNote: '24-month contract and at least 10 bikes per site. Upgrade to Bare (€14.90 + VAT a month) or Oinaztu (€8.90 + VAT a month) through payroll. Team Total from 50 bikes (€71.90): team assumption, with the same €3 discount.',
    benefits: {
      eyebrow: 'Benefits',
      title: 'For the employer and for its staff.',
      groups: [
        ['For the employer', [
          'A measure that counts towards the sustainable mobility plan required by Ley 9/2025.',
          'One invoice and a quarterly report of anonymised trips for the plan.',
          'No fleet to manage: the local dealer delivers and services the bikes.',
          'A known cost: one fee per bike a month for 24 months.']],
        ['For staff', [
          'An e-bike to ride to work without buying one.',
          'A named Velora workshop near home or work.',
          'Repair or replacement within 48 hours (24 hours with Team Total) and theft cover.',
          'A test ride on their own route, a 15-minute handover and an “I have a problem” button in the app.']]
      ]
    },
    request: {
      eyebrow: 'How to start',
      title: 'Request a diagnostic.',
      lead: 'Velora’s B2B team works with each employer together with the local Velora dealer.',
      steps: [
        ['Send the form', 'Choose “Employers” under Contact and tell us the size of your site.'],
        ['Diagnostic with HR', 'We review your site’s mobility plan together.'],
        ['Pilot at one site', 'We start with at least 10 bikes at one workplace.']
      ],
      plus: 'See all Velora+ services'
    },
    taxNote: 'An employer-paid bike may count as payment in kind: each employer confirms the tax treatment.',
    eyebrow: 'Velora+ Team · employers',
    title: 'Sustainable mobility for your workforce.',
    lead: 'For HR and mobility managers: check whether Spain’s Ley 9/2025 applies to your site, estimate the cost of Velora+ Team and request a diagnostic.',
    checker: {
      eyebrow: 'Checker', title: 'Does the law apply to your site?',
      rule: 'Ley 9/2025 requires work centres with more than 200 workers, or 100 per shift, to have a sustainable mobility plan that includes cycling.',
      site: 'Workers at the site', shift: 'Workers on the largest shift',
      yes: 'Based on your figures, your site is above the threshold and must have a sustainable mobility plan.',
      no: 'Based on your figures, your site is not above the threshold of more than 200 workers or 100 per shift.',
      empty: 'Enter your site’s figures.',
      note: 'For guidance only; confirm with your legal adviser.'
    },
    stepsEyebrow: 'How it works', stepsTitle: 'Four steps, one invoice.',
    steps: [
      ['Diagnostic with HR', 'We review your site’s mobility plan with you.'],
      ['Pilot at one site', 'We start with at least 10 bikes at one work centre.'],
      ['Staff choose on the portal', 'Each person picks a bike; the local dealer delivers and services it.'],
      ['One invoice and a quarterly report', 'With anonymised trips for your mobility plan.']
    ],
    sim: {
      eyebrow: 'Simulator', title: 'What does it cost?',
      bikes: 'Number of bikes', plan: 'Plan', team: 'Team', total: 'Team Total',
      per: 'Price per bike a month', month: 'Monthly total (excl. VAT)', vat: 'VAT (21%)', withVat: 'Monthly total incl. VAT', contract: '24-month contract (excl. VAT)',
      rules: 'At least 10 bikes per site and a 24-month contract. From 50 bikes, €3 less per bike a month (Team €56.90; Team Total €71.90).',
      teamInc: 'Team: bike, maintenance, parts, theft and liability cover (€150 excess) and one service day a year.',
      totalInc: 'Team Total: adds own-damage cover (€50 excess), 24 h replacement, a spare bike on site and two service days.',
      note: 'Indicative simulation using Velora+ Team prices.'
    },
    cta: 'Request a diagnostic'
  },

  strategy: {
    eyebrow: 'Marketing strategy',
    title: 'How we thought about this site.',
    lead: 'The marketing reasoning behind each section.',
    targetsTitle: 'Target audiences',
    targets: [
      ['People who ride to work', 'Urban commuters who ride every working day. They have their own path from the home page: Haizea, a test ride on their route and Velora+ Care or Free.'],
      ['Employers covered by Ley 9/2025', 'Sites with more than 200 workers or 100 per shift. They have their own page, with a checker, a cost simulator and a diagnostic.']
    ],
    posTitle: 'Positioning',
    archTitle: 'Brand architecture',
    arch: [['Velora', 'The bikes: Haizea, Bare, Tximista and Oinaztu.'], ['Velora+', 'The service layer (Care, Team and Free), sold by the same dealers.']],
    funnelTitle: 'Funnel, and where it lives on the site',
    funnel: [
      ['Awareness', 'Bus-shelter campaign “Your 7 km, no sweat”, with a QR code to the home page.'],
      ['Consideration', 'Commute calculator, the “Which Velora is right for me?” quiz and the FAQ.'],
      ['Conversion', 'A test ride on your own route, and a diagnostic for employers.'],
      ['Loyalty', 'Velora+ Care, a named workshop and buying the Free bike after 12 months.']
    ],
    kpiTitle: 'KPIs we would track',
    kpis: ['Test-ride requests per city', 'Test-ride-to-purchase rate', 'Share of buyers adding Care', 'B2B diagnostics requested', 'Velora+ Free waitlist sign-ups'],
    qrTitle: 'Campaign links (QR per city)',
    qrLead: 'Each bus shelter carries a QR code with its city, so visits from each one can be measured:',
    note: 'Academic project; Velora Mobility is a fictitious company and all figures are team assumptions.'
  },

  models: {
    haizea: { name: 'Haizea', kind: 'Essential urban', price: '€2,099',
      blurb: 'The everyday urban e-bike: 28″, rear hub motor, lights, mudguards and rack as standard.',
      services: 'Velora+ Care: €29.90 a month. Also with Velora+ Team (through your employer) and, soon, Velora+ Free.' },
    bare: { name: 'Bare', kind: 'Premium urban', price: '€3,199',
      blurb: 'For daily riders who want minimal upkeep: mid-drive motor and belt, no chain.',
      services: 'Velora+ Care: €32.90 a month. With Velora+ Team, staff can upgrade to Bare for €14.90 + VAT a month through payroll.',
      page: {
        eyebrow: 'Bare · premium urban e-bike',
        title: 'Bare. Calm, no chain.',
        lead: 'Bare means “calm” in Basque. It is Velora’s premium urban e-bike for people who ride every day and want minimal upkeep: a Gates belt and a Shimano Nexus 5 hub, with no chain to clean or replace.',
        chips: ['250 W mid-drive · up to 80 Nm', 'Removable ≈ 625 Wh battery', 'Up to 100 km*', 'Gates belt'],
        specs: [
          ['Use', 'Premium urban, for everyday riding'],
          ['Frame and wheels', '28″; low or mid step'],
          ['Motor', '250 W mid-drive, up to 80 Nm (Bafang M420 class)'],
          ['Assistance', 'Up to 25 km/h (pedelec)'],
          ['Battery and range', '≈ 625 Wh, removable; up to 100 km'],
          ['Drivetrain', 'Gates belt + Shimano Nexus 5 hub'],
          ['Equipment', 'Suspension seatpost and integrated lights'],
          ['Anti-theft', 'GPS tracker'],
          ['Price', '€3,199 (recommended retail price, VAT included)']
        ],
        adv: [
          ['No chain', 'Gates belt and internal hub: no chain to clean or replace.'],
          ['More range', 'A removable ≈ 625 Wh battery for up to 100 km.'],
          ['Looked after nearby', 'Built and serviced by a specialist Velora dealer.'],
          ['Ready for 2027', 'A removable, replaceable battery, as the new EU rule requires.']
        ]
      } },
    tximista: { name: 'Tximista', kind: 'Essential folding', price: '€1,999',
      blurb: 'A 20″ folding e-bike of up to 18 kg, to combine cycling with the train or metro.',
      services: 'Velora+ Care: €29.90 a month. Also with Velora+ Team (through your employer) and, soon, Velora+ Free.',
      page: {
        eyebrow: 'Tximista · essential folding e-bike',
        title: 'Tximista. From train to office.',
        lead: 'Tximista means “lightning” in Basque. It is Velora’s folding e-bike for the first and last mile: fold it, take it on the train or metro and ride on to the door.',
        chips: ['250 W pedelec', 'Removable ≈ 360 Wh battery', 'Up to 50 km*', '20″ folding · ≤ 18 kg'],
        specs: [
          ['Use', 'Folding, to combine with public transport'],
          ['Frame and wheels', '20″, folding'],
          ['Weight', 'Up to 18 kg'],
          ['Motor', '250 W rear hub'],
          ['Assistance', 'Up to 25 km/h (pedelec)'],
          ['Battery and range', '≈ 360 Wh, removable; up to 50 km'],
          ['Drivetrain', '7-speed chain'],
          ['Anti-theft', 'GPS-ready (tracker with Velora+)'],
          ['Price', '€1,999 (recommended retail price, VAT included)']
        ],
        adv: [
          ['Takes the train', '20″ folding and up to 18 kg, for the first and last mile.'],
          ['No trapped parts', 'Standard parts any Velora dealer can replace.'],
          ['Ready for 2027', 'A removable, replaceable battery, as the new EU rule requires.'],
          ['Three ways to ride', 'Buy it, get it through Velora+ Team or, soon, rent it with Velora+ Free.']
        ]
      } },
    oinaztu: { name: 'Oinaztu', kind: 'Premium folding', price: '€2,499',
      blurb: 'Compact fold and up to 16 kg, with a torque sensor, to carry every day on Metro and Cercanías.',
      services: 'Velora+ Care: €32.90 a month. With Velora+ Team, staff can upgrade to Oinaztu for €8.90 + VAT a month through payroll.',
      page: {
        eyebrow: 'Oinaztu · premium folding e-bike',
        title: 'Oinaztu. Fold and go.',
        lead: 'Oinaztu means “to flash” in Basque. It is Velora’s premium folding e-bike for people who carry it every day on Metro and Cercanías: a compact fold, up to 16 kg and a torque-sensing motor.',
        chips: ['250 W with torque sensor', 'Removable ≈ 400 Wh battery', 'Up to 55 km*', 'Compact fold · ≤ 16 kg'],
        specs: [
          ['Use', 'Premium folding, to carry every day'],
          ['Frame and wheels', '20″, compact fold for Metro and Cercanías'],
          ['Weight', 'Up to 16 kg'],
          ['Motor', '250 W rear hub with torque sensor'],
          ['Assistance', 'Up to 25 km/h (pedelec)'],
          ['Battery and range', '≈ 400 Wh, removable; up to 55 km'],
          ['Drivetrain', '3-speed internal hub'],
          ['Brakes', 'Hydraulic disc'],
          ['Anti-theft', 'GPS tracker'],
          ['Price', '€2,499 (recommended retail price, VAT included)']
        ],
        adv: [
          ['The lightest', 'Up to 16 kg with a compact fold, to carry every day.'],
          ['Natural pedalling', 'The torque sensor matches the assistance to how hard you pedal.'],
          ['Looked after nearby', 'Built and serviced by a specialist Velora dealer.'],
          ['Ready for 2027', 'A removable, replaceable battery, as the new EU rule requires.']
        ]
      } }
  },

  ebikes: {
    eyebrow: 'Velora e-bikes',
    title: 'Four e-bikes, two families.',
    lead: 'The urban models take their names from the air, the folding ones from lightning. All have a 250 W motor, a removable battery and a Velora workshop nearby.',
    familyEyebrow: 'Family',
    families: [
      ['Urban: door to door.', '28″ wheels and a low or mid-step frame.', ['haizea', 'bare']],
      ['Folding: from train to office.', '20″ wheels to combine cycling with the train or metro.', ['tximista', 'oinaztu']]
    ],
    see: 'See',
    others: 'Other Velora e-bikes',
    bikesEyebrow: 'No motor',
    bikesTitle: 'Looking for a bike without a motor?',
    bikesLead: 'Velora also designs mountain and city bikes.',
    bikesCta: 'See Velora bikes'
  },

  bikes: {
    eyebrow: 'Velora bikes',
    title: 'Bikes for every road.',
    lead: 'We have spent 25 years designing, assembling and distributing bicycles. Besides the e-bikes, Velora makes bikes without a motor for the city, everyday riding, the road and the mountains, sold through specialist dealers.',
    filterLabel: 'Filter by type',
    all: 'All',
    useLabel: 'Best for:',
    models: [
      { key: 'bidea', name: 'Bidea', meaning: '“the way”', kind: 'City',
        text: 'A diamond-frame city bike with an upright position, mudguards, lights and tan-wall tyres.',
        specs: [['Frame', 'Aluminium, diamond frame'], ['Gears', '8-speed internal hub'], ['Wheels', '700 × 40 mm, tan wall'], ['Brakes', 'Disc'], ['Equipment', 'Mudguards, lights and chain guard']],
        use: 'getting around town and leisure rides.' },
      { key: 'egunero', name: 'Egunero', meaning: '“every day”', kind: 'Everyday',
        text: 'A step-through frame that is easy to mount in everyday clothes, with everything you need to carry things daily.',
        specs: [['Frame', 'Aluminium, step-through'], ['Gears', '7-speed'], ['Wheels', '700 × 44 mm, tan wall'], ['Brakes', 'Disc'], ['Equipment', 'Rear rack, mudguards, lights, chain guard and kickstand']],
        use: 'riding to work, to class or to the shops.' },
      { key: 'errepide', name: 'Errepide', meaning: '“road”', kind: 'Road',
        text: 'A road bike with drop bars and deep-section rims, with comfortable geometry for long rides.',
        specs: [['Frame', 'Aluminium, endurance geometry'], ['Gears', '2 × 11-speed'], ['Wheels', '700 × 28 mm, deep-section rims'], ['Brakes', 'Hydraulic disc'], ['Handlebar', 'Drop bar with tape']],
        use: 'road rides and training.' },
      { key: 'mendi', name: 'Mendi', meaning: '“mountain”', kind: 'Mountain',
        text: 'A hardtail mountain bike with a suspension fork and knobbly 29″ wheels, for tracks and trails.',
        specs: [['Frame', 'Aluminium, hardtail'], ['Fork', '100 mm suspension'], ['Gears', '1 × 12-speed'], ['Wheels', '29 × 2.3″, knobbly'], ['Brakes', 'Hydraulic disc']],
        use: 'mountain tracks and trails.' }
    ],
    note: 'Concept models created for the academic project: illustrative images and indicative features. Sizes and prices at your Velora dealer. The range also includes children’s bikes.',
    whyEyebrow: 'Why Velora',
    whyTitle: 'The same bike, looked after nearby.',
    why: [
      ['25 years of bikes', 'We have designed, assembled and distributed bicycles for 25 years.'],
      ['Specialist dealers', 'A specialist shop hands it over and services it, mainly in northern and central Spain.'],
      ['3-year legal guarantee', 'Like every new bike, it carries the 3-year legal guarantee.'],
      ['Standard parts', 'No repair depends on a spare only one brand has.']
    ],
    ctaEyebrow: 'Find yours',
    ctaTitle: 'Try it at your dealer.',
    ctaLead: 'Write to us and we will tell you which Velora dealer is closest.',
    ctaDealer: 'Find your dealer',
    ctaEbikes: 'See e-bikes'
  }
};
