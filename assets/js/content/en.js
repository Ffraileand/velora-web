// English content. Product data, prices and services come from the Velora+
// marketing plan (Group F2). Haizea specifications are design targets to be
// validated in testing.
export default {
  meta: {
    site: 'Velora+',
    description: 'Velora+: Haizea, Velora’s urban e-bike, and the Velora+ Care, Team and Free services. A local Velora workshop, repair or replacement within 48 hours, theft cover and one known monthly price.',
    titles: {
      home: 'Velora+ · Haizea, the urban e-bike that keeps you riding',
      haizea: 'Haizea · urban e-bike · Velora+',
      tech: 'Design and technology · Velora+',
      plus: 'Velora+ services · Care, Team and Free',
      gallery: 'Gallery · Velora+',
      brand: 'Our brand · Velora+',
      contact: 'Contact and test ride · Velora+',
      privacy: 'Privacy · Velora+',
      notFound: 'Page not found · Velora+'
    }
  },
  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    langLabel: 'Language',
    cta: 'Try Haizea',
    prov: 'Provisional image',
    provAlt: 'Provisional illustration of a generic urban e-bike (not a photo of Haizea)',
    targets: '* Design targets, to be validated in testing.',
    vatIncl: 'VAT included',
    rrp: 'Recommended retail price, VAT included',
    soon: 'Coming soon',
    more: 'Learn more',
    close: 'Close',
    prev: 'Previous',
    next: 'Next'
  },
  nav: { home: 'Home', haizea: 'Haizea', tech: 'Design & technology', plus: 'Velora+', gallery: 'Gallery', brand: 'Our brand', contact: 'Contact' },

  home: {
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
    streetLead: 'Haizea arrives at bus shelters with a simple message: your 7 km, without the sweat.',
    streetAlt: 'Simulation of the Haizea poster installed in a city bus shelter',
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
    title: 'Haizea, up close.',
    lead: 'Product views, component details and the launch campaign. The bicycle images are provisional illustrations until product photography is available.',
    filters: { all: 'All', bike: 'Bicycle', detail: 'Details', campaign: 'Campaign', brand: 'Brand' },
    items: {
      side: 'Side view',
      sideDark: 'Side view on Forest',
      hub: 'Rear hub motor',
      battery: 'Removable battery',
      drivetrain: '7-speed drivetrain',
      cockpit: 'Handlebar, display and light',
      rack: 'Rack and rear light',
      poster: 'Launch poster',
      street: 'Simulation at a bus stop',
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
      ['Velora', 'Names all four bikes and carries 25 years of trust.'],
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
    names: [['Haizea', '“the wind”'], ['Bare', '“calm”'], ['Tximista', '“lightning”'], ['Oinaztu', '“to flash”']],
    idEyebrow: 'Visual identity',
    idTitle: 'Logo, colour and type.',
    tagline: 'Your city. Your freedom. Zero worries.',
    taglineEs: '',
    logos: ['Horizontal wordmark', 'Icon', 'App icon'],
    palette: [['Forest', '#123D32'], ['Ivory', '#F5F3EB'], ['Lime', '#C7F36B']],
    type: [['Poppins', 'Headlines and logo'], ['Inter', 'Text and interface']]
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
    lead: 'Provisional text, pending legal review before final publication.',
    blocks: [
      ['Controller', 'Velora Mobility, S.L. The controller’s contact details will be completed before final publication.'],
      ['What data we process', 'The data you give us in the forms: name, email and, if you provide them, phone, company, city and message.'],
      ['Why', 'To answer your request, arrange a test ride with a Velora workshop or send you the information you ask for.'],
      ['Legal basis', 'Your consent, which you can withdraw at any time.'],
      ['Retention', 'For as long as needed to deal with your request.'],
      ['Your rights', 'Access, rectification, erasure, objection, restriction and portability, and the right to complain to the Spanish Data Protection Agency (AEPD).'],
      ['Cookies', 'This site uses no cookies. It only stores your chosen language in your browser.']
    ]
  },

  footer: {
    explore: 'Explore', services: 'Services', lang: 'Language',
    care: 'Velora+ Care', team: 'Velora+ Team', free: 'Velora+ Free',
    rights: 'Velora Mobility, S.L.',
    provNote: 'Product images are provisional illustrations.',
    privacy: 'Privacy'
  },

  notFound: { title: 'This page doesn’t exist.', lead: 'The link may be wrong or the page may have moved.', back: 'Back to home' }
};
