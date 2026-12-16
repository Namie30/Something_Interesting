// BioNova EN / KA language switcher
(function () {

  window.BIONOVA_PHRASES = {
    en: [
      'Farm-ready biodigesters with real-time control.',
      'Turn waste into clean energy and revenue.',
      'Up to 3× cheaper than alternatives.',
      'IoT monitoring from anywhere, anytime.',
    ],
    ka: [
      'ფერმებზე მორგებული ბიოდიჯესტერები, რეალურ დროში კონტროლით.',
      'აქციეთ ნარჩენები სუფთა ენერგიად და შემოსავლად.',
      'ალტერნატივებზე 3-ჯერ უფრო იაფი.',
      'IoT მონიტორინგი ნებისმიერი ადგილიდან, ნებისმიერ დროს.',
    ],
  };

  /* ─────────────────────────────────────────────────────────────
     TRANSLATIONS
  ───────────────────────────────────────────────────────────── */
  const T = {
    en: {
      /* NAV */
      'nav.product':  'Product',
      'nav.projects': 'Projects',
      'nav.pricing':  'Pricing',
      'nav.impact':   'Recognition',
      'nav.team':     'Team',
      'nav.contact':  'Contact',
      'nav.quote':    'Get a quote',
      'nav.book':     'Book a call',
      'book.card.title': 'Book a free call',
      'book.card.sub':   "See when we're free, pick a time, get a calendar invite.",
      'book.eyebrow':    'Book a call',
      'book.title':      'Talk to the BioNova team',
      'book.s1':         'Pick a free time',
      'book.s2':         'Enter your name and email',
      'book.s3':         'Get a calendar invite',
      'book.loading':    'Loading available times…',
      'book.foot':       'Booking is handled securely by Google Calendar.',
      'book.newtab':     'Open in a new tab',

      /* HERO */
      'hero.title': 'Welcome to BioNova',
      'hero.cta1':  "Why we're different",
      'hero.cta2':  'See pricing',

      /* PRODUCT */
      'product.eyebrow': 'What we do',
      'product.h2':      'From farm waste to clean energy',
      'product.p':       'BioNova builds modular, smart, farm-ready biodigesters that turn manure into biogas, electricity and high-value bio-fertilizer, with an IoT app to monitor output, savings and system health from anywhere.',
      'flow.1.h': 'Organic waste in',
      'flow.1.p': 'Manure collected daily from your livestock, 20–30 kg per animal.',
      'flow.2.h': 'BioNova digester',
      'flow.2.p': 'Smart anaerobic digestion right on your farm, monitored 24/7 through our app.',
      'flow.3.h': '3 revenue streams',
      'flow.3.p': 'Biogas, electricity and bio-fertilizer, all from the same unit.',
      'tab.why':   'Why BioNova',
      'tab.app':   'The app',
      'tab.setup': 'Setup',

      'why.c1.h3': 'Designed for farmers',
      'why.c1.p':  'Compact footprint, manure-first design and easy service access. Works on small and mid-size farms without civil-engineering headaches.',
      'why.c2.h3': 'Up to 3× more affordable',
      'why.c2.p':  'Cost-efficient, corrosion-resistant materials and optimized fabrication cut CAPEX, without compromising durability.',
      'why.c3.h3': 'LEGO-style setup',
      'why.c3.p':  'Pre-fabricated modules with quick-connect piping and color-coded ports. Most installs are done in days, not weeks.',
      'why.c4.h3': 'Full app control',
      'why.c4.p':  'Monitor gas, electricity and fertilizer production, track savings, plan maintenance and get alerts from any device.',

      'app.h2': 'The BioNova app',
      'app.p':  'Every unit ships with our monitoring & analytics app. See real-time production, savings and uptime, and share reports with co-ops, banks and partners.',
      'app.li1': 'Biogas, electricity & fertilizer dashboards',
      'app.li2': 'Smart alerts for pH, temperature & feed rate',
      'app.li3': 'Savings & revenue tracking',
      'app.li4': 'Secure cloud access from any device',
      'app.kpi.gas':  'm³ biogas / day',
      'app.kpi.elec': 'kWh electricity / day',
      'app.kpi.fert': 'liters fertilizer / day',
      'app.kpi.note': 'One BN-108 at full load.',

      'setup.1.h4': 'Deliver',
      'setup.1.p':  'Pre-fabricated modules arrive on site.',
      'setup.2.h4': 'Connect',
      'setup.2.p':  'Quick-connect pipes & color-coded ports.',
      'setup.3.h4': 'Start up',
      'setup.3.p':  'Guided commissioning via the app.',
      'setup.4.h4': 'Monitor',
      'setup.4.p':  'Track output, savings and maintenance.',

      /* PROJECTS */
      'proj.eyebrow': 'Projects',
      'proj.h2':      'Digesters going up across Georgia',
      'proj.p':       'Three BioNova digesters are under construction right now: two in western Georgia near the Black Sea coast, and one in Kakheti.',
      'proj.status':  'Under construction',
      'proj.s1.name': 'Khobi, Samegrelo',
      'proj.s1.note': 'Western Georgia · near the Black Sea',
      'proj.s2.name': 'Didi Nedzi, Samegrelo',
      'proj.s2.note': 'Western Georgia · near Khobi',
      'proj.s3.name': 'Kakheti',
      'proj.s3.note': 'Eastern Georgia · farming heartland',
      'proj.cta':     'Bring BioNova to your farm',
      'proj.sea':     'Black Sea',
      'proj.tbilisi': 'Tbilisi',
      'proj.legend':  'Under construction',
      'proj.hover':   'Hover a region or a pin',
      'proj.region.site': 'BioNova site under construction',

      /* PRICING */
      'price.eyebrow':   'Pricing',
      'price.h2':        'Hardware at production price',
      'price.banner.p':  'We sell every digester <strong>at production price</strong>, no markup. We earn by collecting and selling your bio-fertilizer and sharing the revenue with you. <strong>You keep 100% of your electricity revenue.</strong>',
      'price.tab.plans': 'Digesters',
      'price.tab.calc':  'Returns calculator',
      'price.popular':   'Most popular',
      'price.soon':      'Coming soon',
      'price.tag':       'production price',
      'price.li.spec108': 'Digester tank · generator · gas holder',
      'price.li.cap108':  'Best for farms with ~40 cows (800 kg – 1.4 t manure/day)',
      'price.li.spec200': 'Bigger tank and generator, same design',
      'price.li.cap200':  'Best for farms with ~75 cows (1.5 – 2.6 t manure/day)',
      'price.li.same':    'Full hardware & monitoring app',
      'price.li.elec':    'Keep 100% of your electricity revenue',
      'price.li.fertearn':'Earn a share of fertilizer sales',
      'price.li.proto':   'Actively prototyping now',
      'price.btn.partner':'Partner with us',
      'price.btn.notify': 'Reserve early',
      'price.side.h':  'How the model works',
      'price.side.1':  '<b>You buy</b> the digester at production price.',
      'price.side.2':  '<b>You keep</b> 100% of the electricity it makes.',
      'price.side.3':  '<b>We collect</b> and sell the bio-fertilizer.',
      'price.side.4':  '<b>We share</b> the fertilizer revenue with you.',
      'price.side.cta':'Calculate my returns',
      'price.fine':    '*Revenue share applies to net revenue from fertilizer sales. You keep 100% of electricity revenue. Exact terms (tenor, metering, service) are finalized during contracting. Bigger farms can run several units.',

      /* CALCULATOR */
      'calc.lbl.animal':  'Animal',
      'calc.btn.cows':    'Cows',
      'calc.btn.buffalo': 'Buffalo',
      'calc.btn.pigs':    'Pigs',
      'calc.btn.mixed':   'Mixed',
      'calc.lbl.herd':    'Herd size',
      'calc.unit.animals':'animals',
      'calc.lbl.tariff':  'Electricity price',
      'calc.unit.kwh':    'per kWh',
      'calc.scenario.lbl':  'Revenue case',
      'calc.scenario.cons': 'Conservative',
      'calc.scenario.up':   '+ Upside',
      'calc.scenario.hint': 'Conservative counts electricity and solid fertilizer only. Upside adds liquid digestate and carbon credits, assuming you sell everything you produce.',
      'calc.hero.income':   'Estimated yearly net income',
      'calc.net.sub':       '{cur} {rev} revenue − {cur} {opex} running costs',
      'calc.hero.payback':  'Pays for itself in',
      'calc.hero.lifetime': '15-year net value',
      'calc.stream.elec':   'Electricity',
      'calc.stream.solid':  'Solid fertilizer',
      'calc.stream.liquid': 'Liquid digestate',
      'calc.stream.carbon': 'Carbon credits',
      'calc.stream.upside': 'upside',
      'calc.res.biogas':  'Daily biogas',
      'calc.res.elec':    'Daily electricity (net)',
      'calc.res.solid':   'Daily solid fertilizer',
      'calc.res.liquid':  'Daily liquid digestate',
      'calc.res.opex':    'Running costs / yr',
      'calc.reco.hint':   'Sized from your herd.',
      'calc.reco.dyn':    'Digesting {proc} of {avail} t/day · {util}% utilisation',
      'calc.unit.mo':     'mo',
      'calc.unit.yrs':    'yrs',
      'calc.copy':        'Copy my estimate',
      'calc.copied':      'Copied!',
      'calc.cta':         'Talk to us',

      'calc.adv.summary':  'Advanced assumptions (for engineers)',
      'calc.adv.m.lbl':    'Manure per animal (kg/day)',
      'calc.adv.m.small':  'Collectable (barn-captured): ~15–25',
      'calc.adv.ts.lbl':   'Manure total solids TS (%)',
      'calc.adv.ts.small': 'Fresh cattle manure: ~20–28%',
      'calc.adv.vs.lbl':   'Volatile solids VS (% of TS)',
      'calc.adv.vs.small': 'The digestible fraction of the solids.',
      'calc.adv.cy.lbl':   'CH₄ yield (L per kg VS)',
      'calc.adv.cy.small': 'Mesophilic cattle manure: ~200–250',
      'calc.adv.cs.lbl':   'CH₄ share of biogas (%)',
      'calc.adv.cs.small': 'Rest is mostly CO₂. Sets biogas volume.',
      'calc.adv.ge.lbl':   'Genset efficiency (%)',
      'calc.adv.ge.small': 'Generator, electrical output only.',
      'calc.adv.pl.lbl':   'Parasitic load (%)',
      'calc.adv.pl.small': 'Pumps, mixing, heating, controls.',
      'calc.adv.hrt.lbl':  'Retention time HRT (days)',
      'calc.adv.hrt.small':'Lower HRT = more throughput, less gas.',
      'calc.adv.sp.lbl':   'Solid fertilizer price (per kg)',
      'calc.adv.sp.small': '0.89 GEL/kg in our model.',
      'calc.adv.lp.lbl':   'Liquid digestate price (per L)',
      'calc.adv.lp.small': '0.04 GEL/L. Upside case only.',
      'calc.adv.cp.lbl':   'Carbon credit price (per tonne CO₂e)',
      'calc.adv.cp.small': '≈ $10/t. Upside case only.',
      'calc.adv.od.lbl':   'Operating days per year',
      'calc.adv.od.small': '330 leaves room for service downtime.',

      'calc.dv.title':  'Derived from the values above',
      'calc.dv.work':   'Working volume',
      'calc.dv.slurry': 'Slurry fed',
      'calc.dv.cap':    'Capacity per unit',
      'calc.dv.water':  'Dilution water',
      'calc.dv.gas':    'Biogas per t manure',
      'calc.dv.kwh':    'Net power per t',
      'calc.dv.solid':  'Solid fert. per t',
      'calc.dv.liquid': 'Liquid per t',

      'calc.note': '*Estimate from our techno-economic model for the BN-108 ($35,000). Output is capped by what one unit can physically digest; extra herd adds units, not free gas. Real results depend on diet, temperature, retention time and engine condition.',

      /* RECOGNITION */
      'ach.eyebrow':        'Recognition',
      'ach.h2':             'Wins, grants & press',
      'ach.stat.awards':    'awards & recognitions',
      'ach.stat.countries': 'countries',
      'ach.stat.secured':   'secured in grants',
      'ach.spot.tag':       'Biggest win yet · 2026',
      'ach.spot.h3':        'Blueing the Black Sea, Grand Prize Winner',
      'ach.spot.p':         'Up against startups from 40 countries, through 3 selection stages and bootcamps, to a "Shark Tank"-style live finale in Chișinău, Moldova, where BioNova was announced the winner.',
      'ach.spot.backed':    'Backed by',
      'ach.tab.awards':     'Awards',
      'ach.tab.press':      'Press & blog',

      'carbon.badge': 'Future plan',
      'carbon.h2':    'Carbon offset certificates',
      'carbon.sub':   'Offset your car rides, flights or electricity with Gold Standard verified credits from our biogas projects. 1 tonne CO₂ = $30.',
      'carbon.cta':   'Join the waitlist',

      'partners.lbl': 'Supported by 14 partner organizations',

      /* TEAM */
      'team.eyebrow':  'The people',
      'team.h2':       'The team behind BioNova',
      'team.founders': 'Founders',
      'team.core':     'Core Team',
      'team.advisors': 'Advisors',
      'team.p1.name': 'Nikoloz Gongliashvili',
      'team.p1.role': 'CEO',
      'team.p2.name': 'Nikoloz Chikhladze',
      'team.p2.role': 'CTO',
      'team.p3.name': 'Mariam Beltadze',
      'team.p3.role': 'CFO',
      'team.p4.name': 'Abdul Rehman',
      'team.p4.role': 'CPO',
      'team.p5.name': 'Nino Nikoladze',
      'team.p5.role': 'COO',
      'team.p6.name': 'Irakli Svanidze',
      'team.p6.role': 'Startup Mentor | Head of Innovation | Caucasus University',
      'team.p7.name': 'Cecily Kovatch',
      'team.p7.role': 'NJEDA Managing Director | Harvard Business School MBA',
      'team.p8.name': 'Thomas Wittig',
      'team.p8.role': 'CEO @ WITTIGONIA | Digital Growth, Data Insights, Strategy & Optimization',
      'team.p9.name': 'Tamta Mamulaidze',
      'team.p9.role': 'Head of Innovation & AgriTech | Georgian Farmers\' Association (GFA)',

      /* CONTACT */
      'contact.eyebrow': 'Get in touch',
      'contact.h2':      'Get more out of your manure',
      'contact.p':       "We'll help you turn organic waste into energy and new revenue. Tell us about your farm and we'll size the right digester.",
      'contact.call':    'Call us',
      'contact.mail':    'Email us',

      'footer': '© 2026 BioNova. All Rights Reserved.',

      /* SDG tooltips */
      'sdg.0': 'SDG 7: Affordable & Clean Energy',
      'sdg.1': 'SDG 9: Industry, Innovation & Infrastructure',
      'sdg.2': 'SDG 11: Sustainable Cities & Communities',
      'sdg.3': 'SDG 12: Responsible Consumption & Production',
      'sdg.4': 'SDG 17: Partnerships for the Goals',
      'sdg.5': 'SDG 13: Climate Action',
      'sdg.6': 'SDG 14: Life Below Water',
    },

    ka: {
      /* NAV */
      'nav.product':  'პროდუქტი',
      'nav.projects': 'პროექტები',
      'nav.pricing':  'ფასები',
      'nav.impact':   'აღიარება',
      'nav.team':     'გუნდი',
      'nav.contact':  'კონტაქტი',
      'nav.quote':    'მიიღეთ შეთავაზება',
      'nav.book':     'ზარის დაჯავშნა',
      'book.card.title': 'დაჯავშნე უფასო ზარი',
      'book.card.sub':   'ნახე, როდის ვართ თავისუფლები, აირჩიე დრო და მიიღე კალენდრის მოსაწვევი.',
      'book.eyebrow':    'ზარის დაჯავშნა',
      'book.title':      'დაელაპარაკე BioNova-ს გუნდს',
      'book.s1':         'აირჩიე თავისუფალი დრო',
      'book.s2':         'შეიყვანე სახელი და ელფოსტა',
      'book.s3':         'მიიღე კალენდრის მოსაწვევი',
      'book.loading':    'თავისუფალი დროები იტვირთება…',
      'book.foot':       'ჯავშანს უსაფრთხოდ ამუშავებს Google Calendar.',
      'book.newtab':     'ახალ ჩანართში გახსნა',

      /* HERO */
      'hero.title': 'მოგესალმებით BioNova-ში',
      'hero.cta1':  'რით ვართ განსხვავებულები',
      'hero.cta2':  'ფასების ნახვა',

      /* PRODUCT */
      'product.eyebrow': 'რას ვაკეთებთ',
      'product.h2':      'ფერმის ნარჩენებიდან სუფთა ენერგიამდე',
      'product.p':       'BioNova ქმნის მოდულურ, ჭკვიან და ფერმებზე მორგებულ ბიოდიჯესტერებს, რომლებიც ნაკელს ბიოგაზად, ელექტროენერგიად და მაღალეფექტურ ბიოსასუქად გარდაქმნის. IoT აპლიკაციით ნებისმიერი ადგილიდან აკონტროლებთ წარმოებას, დანაზოგსა და სისტემის მდგომარეობას.',
      'flow.1.h': 'ორგანული ნარჩენები',
      'flow.1.p': 'პირუტყვის ნაკელი გროვდება ყოველდღიურად, 20–30 კგ ერთ ცხოველზე.',
      'flow.2.h': 'BioNova-ს ბიოდიჯესტერი',
      'flow.2.p': 'ჭკვიანი ანაერობული გადამუშავება პირდაპირ თქვენს ფერმაში, 24/7 მონიტორინგით აპლიკაციის მეშვეობით.',
      'flow.3.h': '3 შემოსავლის წყარო',
      'flow.3.p': 'ბიოგაზი, ელექტროენერგია და ბიოსასუქი ერთი დანადგარიდან.',
      'tab.why':   'რატომ BioNova',
      'tab.app':   'აპლიკაცია',
      'tab.setup': 'ინსტალაცია',

      'why.c1.h3': 'ფერმერებისთვის შექმნილი',
      'why.c1.p':  'კომპაქტური ზომა, ნაკელზე გათვლილი დიზაინი და მარტივად მისადგომი სერვის წერტილები. მუშაობს მცირე და საშუალო ფერმებში, რთული სამშენებლო სამუშაოების გარეშე.',
      'why.c2.h3': '3-ჯერ უფრო ხელმისაწვდომი',
      'why.c2.p':  'ეკონომიური, კოროზიისადმი მდგრადი მასალები და ოპტიმიზებული წარმოება ამცირებს საწყის ხარჯს, გამძლეობის დათმობის გარეშე.',
      'why.c3.h3': 'აწყობა LEGO-ს პრინციპით',
      'why.c3.p':  'წინასწარ დამზადებული მოდულები სწრაფი შეერთების მილებითა და ფერებით კოდირებული პორტებით. ინსტალაციას კვირების ნაცვლად რამდენიმე დღე სჭირდება.',
      'why.c4.h3': 'სრული კონტროლი აპლიკაციით',
      'why.c4.p':  'აკონტროლეთ ბიოგაზის, ელექტროენერგიისა და სასუქის წარმოება, თვალი ადევნეთ დანაზოგს, დაგეგმეთ მომსახურება და მიიღეთ შეტყობინებები ნებისმიერი მოწყობილობიდან.',

      'app.h2': 'BioNova-ს აპლიკაცია',
      'app.p':  'ყველა დანადგარს მოყვება ჩვენი მონიტორინგისა და ანალიტიკის აპლიკაცია. რეალურ დროში ხედავთ წარმოებას, დანაზოგსა და გამართულობას, და შეგიძლიათ ანგარიშები გაუზიაროთ კოოპერატივებს, ბანკებსა და პარტნიორებს.',
      'app.li1': 'ბიოგაზის, ელექტროენერგიისა და სასუქის პანელები',
      'app.li2': 'ჭკვიანი შეტყობინებები pH-ის, ტემპერატურისა და კვების შესახებ',
      'app.li3': 'დანაზოგისა და შემოსავლის აღრიცხვა',
      'app.li4': 'უსაფრთხო ღრუბლოვანი წვდომა ნებისმიერი მოწყობილობიდან',
      'app.kpi.gas':  'მ³ ბიოგაზი / დღეში',
      'app.kpi.elec': 'კვტ·სთ ელექტროენერგია / დღეში',
      'app.kpi.fert': 'ლიტრი სასუქი / დღეში',
      'app.kpi.note': 'ერთი BN-108 სრული დატვირთვით.',

      'setup.1.h4': 'მიწოდება',
      'setup.1.p':  'წინასწარ დამზადებული მოდულები მოგეწოდებათ ადგილზე.',
      'setup.2.h4': 'შეერთება',
      'setup.2.p':  'სწრაფი შეერთების მილები და ფერებით კოდირებული პორტები.',
      'setup.3.h4': 'გაშვება',
      'setup.3.p':  'სისტემის გაშვება აპლიკაციის დახმარებით.',
      'setup.4.h4': 'მონიტორინგი',
      'setup.4.p':  'წარმოების, დანაზოგისა და მომსახურების კონტროლი.',

      /* PROJECTS */
      'proj.eyebrow': 'პროექტები',
      'proj.h2':      'ბიოდიჯესტერები შენდება საქართველოს მასშტაბით',
      'proj.p':       'ამ ეტაპზე BioNova-ს სამი ბიოდიჯესტერი შენდება: ორი დასავლეთ საქართველოში, შავი ზღვის სანაპიროსთან ახლოს, და ერთი კახეთში.',
      'proj.status':  'მშენებლობის პროცესში',
      'proj.s1.name': 'ხობი, სამეგრელო',
      'proj.s1.note': 'დასავლეთ საქართველო · შავ ზღვასთან ახლოს',
      'proj.s2.name': 'დიდი ნეძი, სამეგრელო',
      'proj.s2.note': 'დასავლეთ საქართველო · ხობის მახლობლად',
      'proj.s3.name': 'კახეთი',
      'proj.s3.note': 'აღმოსავლეთ საქართველო · სოფლის მეურნეობის გული',
      'proj.cta':     'BioNova თქვენს ფერმაში',
      'proj.sea':     'შავი ზღვა',
      'proj.tbilisi': 'თბილისი',
      'proj.legend':  'მშენებლობის პროცესში',
      'proj.hover':   'მიიტანეთ კურსორი რეგიონზე ან ნიშნულზე',
      'proj.region.site': 'აქ BioNova-ს ბიოდიჯესტერი შენდება',

      /* PRICING */
      'price.eyebrow':   'ფასები',
      'price.h2':        'ტექნიკა საწარმოო ფასად',
      'price.banner.p':  'ყველა ბიოდიჯესტერს ვყიდით <strong>საწარმოო ფასად</strong>, დანამატის გარეშე. ჩვენ ვშოულობთ თქვენი ბიოსასუქის შეგროვებითა და გაყიდვით, შემოსავალს კი თქვენთან ვინაწილებთ. <strong>ელექტროენერგიის შემოსავლის 100% თქვენთან რჩება.</strong>',
      'price.tab.plans': 'ბიოდიჯესტერები',
      'price.tab.calc':  'შემოსავლის კალკულატორი',
      'price.popular':   'ყველაზე პოპულარული',
      'price.soon':      'მალე',
      'price.tag':       'საწარმოო ფასი',
      'price.li.spec108': 'რეზერვუარი · გენერატორი · გაზჰოლდერი',
      'price.li.cap108':  'საუკეთესოა ~40 ძროხიანი ფერმისთვის (800 კგ – 1.4 ტ ნაკელი დღეში)',
      'price.li.spec200': 'უფრო დიდი რეზერვუარი და გენერატორი, იგივე დიზაინი',
      'price.li.cap200':  'საუკეთესოა ~75 ძროხიანი ფერმისთვის (1.5 – 2.6 ტ ნაკელი დღეში)',
      'price.li.same':    'სრული აპარატურა და მონიტორინგის აპლიკაცია',
      'price.li.elec':    'ელექტროენერგიის შემოსავლის 100% თქვენია',
      'price.li.fertearn':'იღებთ წილს სასუქის გაყიდვებიდან',
      'price.li.proto':   'მიმდინარეობს აქტიური პროტოტიპირება',
      'price.btn.partner':'გახდით პარტნიორი',
      'price.btn.notify': 'დაჯავშნეთ წინასწარ',
      'price.side.h':  'როგორ მუშაობს მოდელი',
      'price.side.1':  '<b>ყიდულობთ</b> ბიოდიჯესტერს საწარმოო ფასად.',
      'price.side.2':  '<b>ინარჩუნებთ</b> გამომუშავებული ელექტროენერგიის 100%-ს.',
      'price.side.3':  '<b>ჩვენ ვაგროვებთ</b> და ვყიდით ბიოსასუქს.',
      'price.side.4':  '<b>ვინაწილებთ</b> სასუქის შემოსავალს თქვენთან.',
      'price.side.cta':'გამოთვალეთ შემოსავალი',
      'price.fine':    '*შემოსავლის გაზიარება ეხება სასუქის გაყიდვიდან მიღებულ წმინდა შემოსავალს. ელექტროენერგიის შემოსავლის 100% თქვენთან რჩება. ზუსტი პირობები (ვადა, აღრიცხვა, სერვისი) განისაზღვრება ხელშეკრულებით. მსხვილ ფერმებს შეუძლიათ რამდენიმე დანადგარის გამოყენება.',

      /* CALCULATOR */
      'calc.lbl.animal':  'ცხოველი',
      'calc.btn.cows':    'ძროხა',
      'calc.btn.buffalo': 'კამეჩი',
      'calc.btn.pigs':    'ღორი',
      'calc.btn.mixed':   'შერეული',
      'calc.lbl.herd':    'საქონლის რაოდენობა',
      'calc.unit.animals':'სული',
      'calc.lbl.tariff':  'ელექტროენერგიის ტარიფი',
      'calc.unit.kwh':    '1 კვტ·სთ-ზე',
      'calc.scenario.lbl':  'შემოსავლის სცენარი',
      'calc.scenario.cons': 'კონსერვატიული',
      'calc.scenario.up':   '+ დამატებითი',
      'calc.scenario.hint': 'კონსერვატიული ითვლის მხოლოდ ელექტროენერგიას და მყარ სასუქს. დამატებითი სცენარი ამატებს თხევად დიჯესტატს და ნახშირბადის კრედიტებს, თუ ყველაფერს გაყიდით.',
      'calc.hero.income':   'სავარაუდო წლიური წმინდა შემოსავალი',
      'calc.net.sub':       '{cur} {rev} შემოსავალი − {cur} {opex} საექსპლუატაციო ხარჯი',
      'calc.hero.payback':  'ანაზღაურების ვადა',
      'calc.hero.lifetime': '15-წლიანი წმინდა ღირებულება',
      'calc.stream.elec':   'ელექტროენერგია',
      'calc.stream.solid':  'მყარი სასუქი',
      'calc.stream.liquid': 'თხევადი დიჯესტატი',
      'calc.stream.carbon': 'ნახშირბადის კრედიტები',
      'calc.stream.upside': 'დამატებითი',
      'calc.res.biogas':  'ბიოგაზი (დღეში)',
      'calc.res.elec':    'ელექტროენერგია, წმინდა (დღეში)',
      'calc.res.solid':   'მყარი სასუქი (დღეში)',
      'calc.res.liquid':  'თხევადი დიჯესტატი (დღეში)',
      'calc.res.opex':    'საექსპლუატაციო ხარჯი / წელი',
      'calc.reco.hint':   'გამოითვლება საქონლის რაოდენობით.',
      'calc.reco.dyn':    'მუშავდება {proc} / {avail} ტ/დღეში · {util}% დატვირთვა',
      'calc.unit.mo':     'თვე',
      'calc.unit.yrs':    'წელი',
      'calc.copy':        'შეფასების კოპირება',
      'calc.copied':      'დაკოპირდა!',
      'calc.cta':         'დაგვიკავშირდით',

      'calc.adv.summary':  'დეტალური პარამეტრები (ინჟინრებისთვის)',
      'calc.adv.m.lbl':    'ნაკელი ცხოველზე (კგ/დღეში)',
      'calc.adv.m.small':  'შეგროვებადი (სადგომში): ~15–25',
      'calc.adv.ts.lbl':   'მშრალი ნივთიერება TS (%)',
      'calc.adv.ts.small': 'ახალი პირუტყვის ნაკელი: ~20–28%',
      'calc.adv.vs.lbl':   'აქროლადი ნივთიერება VS (TS-ის %)',
      'calc.adv.vs.small': 'მშრალი ნივთიერების გადასამუშავებელი ნაწილი.',
      'calc.adv.cy.lbl':   'CH₄ გამოსავალი (ლ / კგ VS)',
      'calc.adv.cy.small': 'მეზოფილური რეჟიმი: ~200–250',
      'calc.adv.cs.lbl':   'CH₄ წილი ბიოგაზში (%)',
      'calc.adv.cs.small': 'დანარჩენი ძირითადად CO₂-ია. განსაზღვრავს ბიოგაზის მოცულობას.',
      'calc.adv.ge.lbl':   'გენერატორის ეფექტურობა (%)',
      'calc.adv.ge.small': 'გენერატორი, მხოლოდ ელექტრო გამომუშავება.',
      'calc.adv.pl.lbl':   'საკუთარი მოხმარება (%)',
      'calc.adv.pl.small': 'ტუმბოები, შერევა, გათბობა, მართვა.',
      'calc.adv.hrt.lbl':  'გადამუშავების დრო HRT (დღე)',
      'calc.adv.hrt.small':'ნაკლები HRT = მეტი ნაკადი, ნაკლები გაზი.',
      'calc.adv.sp.lbl':   'მყარი სასუქის ფასი (კგ-ზე)',
      'calc.adv.sp.small': '0.89 ₾/კგ ჩვენს მოდელში.',
      'calc.adv.lp.lbl':   'თხევადი დიჯესტატის ფასი (ლიტრზე)',
      'calc.adv.lp.small': '0.04 ₾/ლ. მხოლოდ დამატებით სცენარში.',
      'calc.adv.cp.lbl':   'ნახშირბადის კრედიტის ფასი (ტონა CO₂e)',
      'calc.adv.cp.small': '≈ $10/ტ. მხოლოდ დამატებით სცენარში.',
      'calc.adv.od.lbl':   'სამუშაო დღე წელიწადში',
      'calc.adv.od.small': '330 დღე ტოვებს დროს მომსახურებისთვის.',

      'calc.dv.title':  'გამოთვლილია ზემოთ მითითებული მონაცემებიდან',
      'calc.dv.work':   'სამუშაო მოცულობა',
      'calc.dv.slurry': 'მიწოდებული ნაკადი',
      'calc.dv.cap':    'ერთი დანადგარის სიმძლავრე',
      'calc.dv.water':  'გასაზავებელი წყალი',
      'calc.dv.gas':    'ბიოგაზი 1 ტ ნაკელზე',
      'calc.dv.kwh':    'წმინდა ენერგია 1 ტონაზე',
      'calc.dv.solid':  'მყარი სასუქი 1 ტონაზე',
      'calc.dv.liquid': 'თხევადი 1 ტონაზე',

      'calc.note': '*შეფასება ეფუძნება BN-108-ის ($35,000) ტექნიკურ-ეკონომიკურ მოდელს. გამომუშავება შეზღუდულია იმით, რის გადამუშავებასაც ერთი დანადგარი ახერხებს; მეტი პირუტყვი ნიშნავს მეტ დანადგარს და არა უფასო გაზს. რეალური შედეგი დამოკიდებულია კვებაზე, ტემპერატურაზე, გადამუშავების დროსა და ძრავის მდგომარეობაზე.',

      /* RECOGNITION */
      'ach.eyebrow':        'აღიარება',
      'ach.h2':             'გამარჯვებები, გრანტები და პრესა',
      'ach.stat.awards':    'ჯილდო და აღიარება',
      'ach.stat.countries': 'ქვეყანა',
      'ach.stat.secured':   'მოზიდული გრანტები',
      'ach.spot.tag':       'ყველაზე დიდი გამარჯვება · 2026',
      'ach.spot.h3':        'Blueing the Black Sea, მთავარი პრიზის მფლობელი',
      'ach.spot.p':         '40 ქვეყნის სტარტაპებს ვეჯიბრებოდით, 3 შესარჩევი ეტაპისა და ბუთქემფების გავლით, კიშინიოვში (მოლდოვა) გამართულ „Shark Tank"-ის სტილის ლაივ ფინალამდე, სადაც BioNova გამარჯვებულად დასახელდა.',
      'ach.spot.backed':    'მხარდამჭერები',
      'ach.tab.awards':     'ჯილდოები',
      'ach.tab.press':      'პრესა და ბლოგი',

      'carbon.badge': 'მომავლის გეგმა',
      'carbon.h2':    'ნახშირბადის კომპენსაციის სერტიფიკატები',
      'carbon.sub':   'დააკომპენსირეთ ავტომობილის, ფრენებისა თუ ელექტროენერგიის ემისიები Gold Standard-ით ვერიფიცირებული კრედიტებით ჩვენი ბიოგაზის პროექტებიდან. 1 ტონა CO₂ = $30.',
      'carbon.cta':   'შემატყობინეთ',

      'partners.lbl': '14 პარტნიორი ორგანიზაციის მხარდაჭერით',

      /* TEAM */
      'team.eyebrow':  'ჩვენი ხალხი',
      'team.h2':       'გუნდი BioNova-ს უკან',
      'team.founders': 'დამფუძნებლები',
      'team.core':     'ძირითადი გუნდი',
      'team.advisors': 'მრჩევლები',
      'team.p1.name': 'ნიკოლოზ გონგლიაშვილი',
      'team.p1.role': 'CEO',
      'team.p2.name': 'ნიკოლოზ ჩიხლაძე',
      'team.p2.role': 'CTO',
      'team.p3.name': 'მარიამ ბელთაძე',
      'team.p3.role': 'CFO',
      'team.p4.name': 'აბდულ რეჰმანი',
      'team.p4.role': 'CPO',
      'team.p5.name': 'ნინო ნიკოლაძე',
      'team.p5.role': 'COO',
      'team.p6.name': 'ირაკლი სვანიძე',
      'team.p6.role': 'სტარტაპ მენტორი | ინოვაციების ხელმძღვანელი | კავკასიის უნივერსიტეტი',
      'team.p7.name': 'სესილი კოვაჩი',
      'team.p7.role': 'NJEDA-ს მართველი დირექტორი | ჰარვარდის ბიზნეს სკოლის MBA',
      'team.p8.name': 'ტომას ვიტიგი',
      'team.p8.role': 'CEO @ WITTIGONIA | ციფრული ზრდა, მონაცემთა ანალიზი, სტრატეგია და ოპტიმიზაცია',
      'team.p9.name': 'თამთა მამულაიძე',
      'team.p9.role': 'ინოვაციებისა და აგროტექნოლოგიების ხელმძღვანელი | საქართველოს ფერმერთა ასოციაცია (GFA)',

      /* CONTACT */
      'contact.eyebrow': 'დაგვიკავშირდით',
      'contact.h2':      'მიიღეთ მეტი სარგებელი ნარჩენებისგან',
      'contact.p':       'დაგეხმარებით ორგანული ნარჩენების ენერგიად და ახალ შემოსავლად გარდაქმნაში. მოგვიყევით თქვენი ფერმის შესახებ და შევარჩევთ შესაფერის ბიოდიჯესტერს.',
      'contact.call':    'დაგვირეკეთ',
      'contact.mail':    'მოგვწერეთ',

      'footer': '© 2026 BioNova. ყველა უფლება დაცულია.',

      /* SDG tooltips */
      'sdg.0': 'SDG 7: ხელმისაწვდომი და სუფთა ენერგია',
      'sdg.1': 'SDG 9: ინდუსტრია, ინოვაცია და ინფრასტრუქტურა',
      'sdg.2': 'SDG 11: მდგრადი ქალაქები და თემები',
      'sdg.3': 'SDG 12: პასუხისმგებლიანი მოხმარება და წარმოება',
      'sdg.4': 'SDG 17: პარტნიორობა მიზნებისთვის',
      'sdg.5': 'SDG 13: კლიმატის ცვლილების წინააღმდეგ ბრძოლა',
      'sdg.6': 'SDG 14: სიცოცხლე წყლის ქვეშ',
    },
  };

  /* ─────────────────────────────────────────────────────────────
     APPLY LANGUAGE
  ───────────────────────────────────────────────────────────── */
  function applyLang(lang) {
    if (!T[lang]) lang = 'en';
    const dict = T[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = dict[el.dataset.i18nHtml];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll('.sdg-node').forEach((node, i) => {
      const v = dict[`sdg.${i}`];
      if (v) node.dataset.sdg = v;
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle('lang-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    document.documentElement.lang = lang;
    try { localStorage.setItem('bionova-lang', lang); } catch (_) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  /* ─────────────────────────────────────────────────────────────
     BOOT
  ───────────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });
    let saved = 'en';
    try { saved = localStorage.getItem('bionova-lang') || 'en'; } catch (_) {}
    applyLang(saved);
  });

  window.bionovaI18n = { applyLang, T };
})();
