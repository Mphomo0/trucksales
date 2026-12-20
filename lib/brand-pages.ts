import type { GuideSlug } from '@/components/sections/shared/RelatedGuides'
import { BRAND_ROUTES, type BrandRoute } from './brands'

export type BrandSlug = BrandRoute['slug']

export interface BrandFaq {
  question: string
  answer: string
}

/**
 * Copy that differs between the /brands/[brand] landing pages. Everything
 * else (titles, headings, CTAs, JSON-LD) is built from the brand's label in
 * BRAND_ROUTES, so a wording change to the shared template lands on all nine
 * pages at once.
 */
export interface BrandPageContent {
  metaDescription: string
  /** Open Graph and Twitter description. */
  socialDescription: string
  heroIntro: string
  aboutHeading: string
  /** Paragraphs. May cite a source inline as `[text](https://...)`. */
  about: string[]
  /** Spelled out because the article goes by sound: "an Isuzu", "a UD". */
  whyHeading: string
  whyPoints: string[]
  /** Defaults to "Every <label> truck currently in stock at our Gauteng branches." */
  stockIntro?: string
  /** Defaults to "Common questions about buying used <label> trucks from A-Z Truck Sales." */
  faqIntro?: string
  /** Brand name in the vehicle JSON-LD. Defaults to the label. */
  schemaBrandName?: string
  guides: GuideSlug[]
  faqs: BrandFaq[]
}

const BRAND_CONTENT = {
  isuzu: {
    metaDescription:
      'Browse used Isuzu trucks for sale in Gauteng. N-Series, F-Series & more. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Isuzu trucks in Gauteng. N-Series and F-Series rigid trucks.',
    heroIntro:
      'Browse our range of used Isuzu N-Series and F-Series rigid trucks, from NPR 400 delivery trucks to FTR 850 8 ton trucks. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Isuzu Trucks: Built for South African Roads',
    about: [
      'Isuzu is a well-known commercial vehicle brand in South Africa, and its trucks are a popular choice for delivery, distribution, construction and medium-duty transport. Isuzu Motors South Africa backs its trucks locally, and you can find the nearest Isuzu truck dealer on its [dealer locator](https://www.isuzu.co.za/locator?vehicles=trucks).',
      'The N-Series (NMR, NPR, NQR) is ideal for city delivery and medium-duty work, while the F-Series (FRR, FSR, FTR, FVM, FVZ) handles heavier loads and longer distance routes. [Isuzu South Africa rates the N-Series](https://www.isuzu.co.za/trucks) at 4 200 to 8 999 kg GVM and the F-Series at 11 000 to 26 000 kg. Both ranges are available in dropside, box body, refrigerated and curtain side configurations.',
      'The number in an Isuzu model name points to its size class. On the [Isuzu F-Series spec sheet](https://ik.imagekit.io/isuzu/isuzu/trucks/f-series/F-SERIES%20range%20specifications_May%202023.pdf) the FRR 550 and FRR 600 have an 11 000 kg GVM, the FSR 800 has 14 000 kg and the FTR 850 has 15 500 kg, with body and payload allowances of about 7 500, 10 100 and 10 440 kg. That is why an FTR 850 is sold as an 8 ton truck: it carries roughly 8 tons once a body is fitted. At the light end, the NPR 300, NPR 400 and NQR 500 we stock sit in the 3 to 5 ton class, and many of them are AMT automatics.',
      'We also stock [Isuzu truck spares](/spares) at our branches, including engines and gearboxes for common N-Series and F-Series models.',
    ],
    whyHeading: 'Why Choose an Isuzu Truck?',
    whyPoints: [
      'Isuzu truck dealers across South Africa',
      'N-Series and F-Series from 4.2 to 26 tons GVM',
      'AMT automatic versions of many models',
      'Wide range of body configurations',
      'Spares stocked at our Gauteng branches',
    ],
    guides: ['isuzu-vs-hino-vs-fuso', 'buying-guide', 'what-to-check-before-buying'],
    faqs: [
      {
        question: 'What Isuzu truck models do you sell?',
        answer:
          'We stock used Isuzu N-Series trucks (NMR, NPR and NQR) and F-Series trucks (FRR, FSR, FTR, FVM and FVZ) at our Alberton and Boksburg branches in Gauteng, in dropside, box body, refrigerated and curtain side configurations. Isuzu South Africa rates the N-Series at 4 200 to 8 999 kg GVM and the F-Series at 11 000 to 26 000 kg.',
      },
      {
        question: 'Do you have used Isuzu NPR trucks for sale?',
        answer:
          'Yes, the Isuzu NPR is one of our most popular models and stock changes regularly. We often have the NPR 400 and sometimes the NPR 300, both in the 3 to 5 ton class, in manual and AMT automatic versions. The NPR is well suited to city delivery, retail distribution and service work. Check our current stock below or contact us for the latest NPR availability.',
      },
      {
        question: 'Which used Isuzu suits my load?',
        answer:
          'As a rough guide, the NMR 250 suits loads of about 1 to 2.5 tons, the NPR 300, NPR 400 and NQR 500 about 3 to 5 tons, the FRR 550 and FRR 600 about 6 to 7 tons, the FSR 800 and FTR 850 about 8 to 9 tons, and the FVM 1200 and FVZ 1400 10 tons and up. Payload depends on the body fitted, so confirm the figure for a specific truck with our team, who can match the right model to your payload and route, or compare trucks by size on our tonnage pages.',
      },
      {
        question: 'Are Isuzu truck spares available?',
        answer:
          'Yes. Isuzu parts are available through Isuzu truck dealers, and we also stock Isuzu truck spares at our branches for common service items.',
      },
      {
        question: 'Do you help with Isuzu truck financing?',
        answer:
          'Yes, we work with vehicle finance providers. Contact our sales team to discuss options for your Isuzu truck purchase.',
      },
    ],
  },
  hino: {
    metaDescription:
      'Browse used Hino trucks for sale in Gauteng. 300-Series & 500-Series trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Hino trucks in Gauteng. 300-Series and 500-Series.',
    heroIntro:
      'Browse our range of used Hino 300-Series and 500-Series rigid trucks. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Hino Trucks — Japanese Reliability for South African Roads',
    about: [
      'Hino is one of Japan’s leading commercial vehicle manufacturers with a strong presence in South Africa. Known for reliable engines, low operating costs and excellent parts availability, Hino trucks are a top choice for delivery, distribution and light-to-medium duty transport.',
      'The 300-Series range covers 3.5 to 8.5 tons GVM and is ideal for city delivery, retail distribution and service vehicles. The 500-Series covers 8.5 to 18 tons GVM and handles medium-duty route work, refrigerated transport and bulk delivery.',
    ],
    whyHeading: 'Why Choose a Hino Truck?',
    whyPoints: [
      'Excellent fuel economy',
      'Proven Japanese engineering and reliability',
      'Low operating and maintenance costs',
      'Wide range of body configurations available',
      'Strong dealer and service network in SA',
      'Good resale value',
    ],
    guides: ['isuzu-vs-hino-vs-fuso', 'buying-guide', 'what-to-check-before-buying'],
    faqs: [
      {
        question: 'Does A-Z Truck Sales sell used Hino trucks?',
        answer:
          'Yes, we stock used Hino trucks including 300-Series and 500-Series models. Hino is one of our key brands due to its reputation for reliability and strong dealer support in South Africa.',
      },
      {
        question: 'What Hino truck models do you sell?',
        answer:
          'We sell used Hino 300-Series (ranging from 3.5 to 8.5 tons GVM) and 500-Series (8.5 to 18 tons GVM) in dropside, box body, refrigerated and curtain side configurations.',
      },
      {
        question: 'Which used Hino truck suits my load?',
        answer:
          'Light 300-Series models such as the 614, 714, 815 and 915 suit payloads of roughly 1 to 5 tons for city delivery and service work. 500-Series models such as the 1626, 1627 and 1726 carry roughly 8 to 18 tons for route and distribution work. Payload depends on the body fitted, so confirm the figure for a specific truck with our team or compare trucks by size on our tonnage pages.',
      },
      {
        question: 'How much does a used Hino truck cost?',
        answer:
          'Price depends on the model, year, mileage and body. Light 300-Series trucks sit at the lower end and 500-Series heavy rigids at the higher end. Every Hino in stock is listed on this page with its price including VAT, and our team can help you arrange vehicle finance.',
      },
      {
        question: 'Why buy a used Hino truck from A-Z?',
        answer:
          'Our team knows the Hino range and can help you choose the right model for delivery, distribution or fleet work. Hino trucks offer excellent fuel economy, proven Japanese reliability and low operating costs.',
      },
      {
        question: 'Are Hino truck spares easy to find in South Africa?',
        answer:
          'Yes, Hino has a strong dealer network and parts availability across SA. We also stock common Hino spares at our branches.',
      },
      {
        question: 'Can I test drive a Hino truck at your branch?',
        answer:
          'Visits are by appointment. Contact us to arrange a viewing and test drive at our Alberton or Boksburg branch.',
      },
    ],
  },
  fuso: {
    metaDescription:
      'Browse used Fuso trucks for sale in Gauteng. Canter, Fighter & more. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Fuso trucks in Gauteng. Canter and Fighter models.',
    heroIntro:
      'Browse our range of used Fuso Canter, FJ and Fighter rigid trucks, from 3 to 4 ton Canters for city delivery to 8 ton FJ16 and Fighter trucks for route work. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Fuso Trucks: Light- and Medium-Duty Excellence',
    about: [
      'Fuso is a Japanese commercial vehicle brand with a strong reputation for light-duty trucks in South Africa. The Canter range is a common choice for city delivery, service vehicles and light commercial transport.',
      '[FUSO South Africa rates the Canter](https://www.fuso.co.za/vehicles/medium-commercial-vehicles-35t-85t-gvm-ldt/fuso-canter/) at 5 400 to 7 500 kg GVM with a payload of about 2 to 4 tons, making it an ideal choice for businesses needing a manoeuvrable truck for urban routes. For heavier route work, the [FJ](https://www.fuso.co.za/vehicles/heavy-commercial-vehicle-85-165t-gvm-mdt/fuso-fj-hcv/) and [Fighter FK/FM](https://www.fuso.co.za/vehicles/heavy-commercial-vehicle-85-165t-gvm-mdt/fuso-fighter-fkfm/) carry about 8 tons on a 16 000 kg GVM.',
      'Fuso model codes tell you the size of the truck. The number before the dash is roughly the GVM in tons and the number after it is roughly the engine power in horsepower. The [Canter FE7-136 spec sheet](https://www.fuso.co.za/media/eweeiq40/canter_fe7-136_td_2021.pdf) lists a 7 500 kg GVM, 100 kW and a 6.8 m turning radius, the [FK13-240](https://www.fuso.co.za/media/ojnnrz2s/fighter_fk13-240_2021.pdf) lists 13 500 kg and 177 kW, and the [FJ16-230L](https://www.fuso.co.za/media/3pwftveo/fj16-230l_2021.pdf) lists 16 000 kg and 170 kW. That is why the same FE7 Canter can be called a 7 ton or a 4 ton truck: 7.5 tons is its GVM, while its body and payload allowance is 5 040 kg, so it carries about 4 tons once a body is fitted.',
    ],
    whyHeading: 'Why Choose a Fuso Truck?',
    whyPoints: [
      'Tight turning circle for city driving',
      'Canter models for loads of about 2 to 4 tons',
      'FJ and Fighter models for loads of about 8 tons',
      'Reliable and easy to maintain',
      'Wide range of body configurations',
      'Competitive pricing in the light-duty segment',
    ],
    stockIntro:
      'Every Fuso truck currently in stock at our Gauteng branches. FE models are Canters, and FJ, FK and FM models are the heavier FJ and Fighter trucks.',
    guides: ['isuzu-vs-hino-vs-fuso', 'buying-guide', 'what-to-check-before-buying'],
    faqs: [
      {
        question: 'What used Fuso trucks do you sell?',
        answer:
          'We stock used Fuso Canter light-duty trucks and heavier FJ and Fighter FK/FM trucks. FUSO rates the Canter at 5 400 to 7 500 kg GVM and about 2 to 4 tons payload, and the FJ and Fighter FK/FM at 16 000 kg GVM and about 8 tons payload. We sell them in dropside, box body, refrigerated and curtain side configurations.',
      },
      {
        question: 'What does a 3, 4, 7 or 8 ton Fuso mean?',
        answer:
          'Usually a Canter or an FJ. In Fuso model codes the first number is roughly the GVM in tons, so an FE7 Canter has a 7.5 ton GVM but carries about 4 tons once a body is fitted. Light Canters such as the FE6 and FE7 suit loads of roughly 3 to 4 tons, and the FJ16, FK13 and FM16 suit about 8 tons. Payload depends on the body fitted, so confirm the figure for a specific truck with our team or compare trucks by size on our tonnage pages.',
      },
      {
        question: 'How much does a used Fuso truck cost?',
        answer:
          'Price depends on the model, year, mileage and body. Canter light-duty trucks sit at the lower end and FJ and Fighter trucks at the higher end. Every Fuso in stock is listed on this page with its price including VAT, and our team can help you arrange vehicle finance.',
      },
      {
        question: 'Are Fuso Canter trucks good for city delivery?',
        answer:
          'Yes, the Fuso Canter is a popular light-duty truck for city delivery in South Africa. Its tight turning circle, 6.8 m on the FE7-136, and its 5 400 to 7 500 kg GVM range make it ideal for urban routes.',
      },
      {
        question: 'Where can I view Fuso trucks in Gauteng?',
        answer:
          'Visit our Alberton or Boksburg branch by appointment. Call us to arrange a viewing of our current Fuso stock.',
      },
    ],
  },
  'ud-trucks': {
    metaDescription:
      'Browse used UD Trucks for sale in Gauteng. Condor, Croner & medium-duty trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used UD Trucks in Gauteng. Condor and Croner models.',
    heroIntro:
      'Browse our range of used UD Trucks including Condor models. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'UD Trucks — Built for Heavy Work',
    about: [
      'UD Trucks (formerly Nissan Diesel) has a strong reputation in South Africa for durable, powerful trucks that handle tough working conditions. The Condor range is especially popular for medium-duty transport, construction and bulk delivery.',
      'Known for their robust engines and reliable drivetrains, UD Trucks offer excellent value in the used truck market. They are a popular choice for owner-drivers and small fleet operators who need a dependable workhorse.',
    ],
    whyHeading: 'Why Choose a UD Truck?',
    whyPoints: [
      'Robust and reliable engines',
      'Good value in the used market',
      'Suitable for medium- to heavy-duty work',
      'Strong parts availability through UD network',
      'Durable drivetrains for tough conditions',
    ],
    stockIntro: 'Recently added UD Trucks available at our Gauteng branches.',
    faqIntro: 'Common questions about buying used UD Trucks from A-Z Truck Sales.',
    schemaBrandName: 'UD Trucks',
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'Does A-Z Truck Sales sell used UD Trucks?',
        answer:
          'Yes, we stock used UD Trucks including Condor and Croner models. UD Trucks are known for their durability, powerful engines and suitability for medium- to heavy-duty transport.',
      },
      {
        question: 'What UD truck models do you sell?',
        answer:
          'We sell used UD Condor (medium-duty) trucks with various body configurations including dropside, box body, refrigerated and curtain side.',
      },
      {
        question: 'Why buy a used UD truck from A-Z?',
        answer:
          'UD Trucks offer excellent value in the medium-duty segment. Known for robust engines and reliable drivetrains, they are a popular choice for owner-drivers and small fleet operators.',
      },
      {
        question: 'Are UD truck spares available in South Africa?',
        answer:
          'Yes, UD Trucks has a solid parts distribution network in South Africa. We also stock common UD spares at our branches for service items.',
      },
      {
        question: 'Where can I view UD trucks in Gauteng?',
        answer:
          'Visit our Alberton or Boksburg branch by appointment. Call or WhatsApp us to arrange a viewing.',
      },
    ],
  },
  man: {
    metaDescription:
      'Browse used MAN trucks and buses for sale in Gauteng, including TGM rigid trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used MAN trucks and buses in Gauteng, including TGM rigid trucks.',
    heroIntro:
      'Browse our range of used MAN TGM rigid trucks and MAN buses. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'MAN Trucks: TGM and TGA Models in Gauteng',
    about: [
      'MAN Truck & Bus builds trucks and buses, and its [South African site covers the TGM, TGS and TGX truck ranges](https://www.man.eu/za/en/trucks/all-models/the-man-tgm/specifications/tgm_l-specifications.html). The TGM is MAN’s [medium-duty truck](https://www.man.eu/global/en/truck/all-models/the-man-tgm-and-man-tgl/overview/tgm_l-overview.html).',
      '[MAN South Africa’s TGM specifications](https://www.man.eu/za/en/trucks/all-models/the-man-tgm/specifications/tgm_l-specifications.html) list a 6.9 litre six-cylinder D0836 engine in 184, 213 and 235 kW outputs, on 4x2, 4x4 and 6x2 chassis. MAN dealer [CFAO Mobility sells the TGM new](https://www.cfaomobility.co.za/new-trucks/man/tgm) as the TGM 18-280 4x2, TGM 18-240 4x4 and TGM 25-280 6x2. Our recent stock has included a 2021 TGM 25-280 with an 8.2 m curtain side body and mesh dropsides, sold with a COF.',
      'We also sell used MAN buses. Recent stock has included 2007 MAN TGA26-350 71-seater buses with De Haan Challenger bodies at our Boksburg branch.',
      'To compare MAN trucks with other makes, see our [10 to 18 ton trucks](/tonnage/10-to-18-ton) and [curtain side trucks](/body-types/curtain-side-trucks). Buying from outside South Africa? We handle the paperwork for [exports to other African countries](/guides/finance-trade-ins-export).',
    ],
    whyHeading: 'Why Choose a MAN Truck?',
    whyPoints: [
      'TGM, TGS and TGX ranges sold new in South Africa',
      'TGM engines from 184 to 235 kW',
      '4x2, 4x4 and 6x2 TGM chassis options',
      'Used MAN buses as well as trucks',
      'Export paperwork handled for African buyers',
    ],
    stockIntro: 'Every MAN truck and bus currently in stock at our Gauteng branches.',
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'What MAN truck models do you sell?',
        answer:
          'We sell used MAN trucks and buses at our Alberton and Boksburg branches in Gauteng. Our recent stock has included the MAN TGM 25-280 curtain side truck and MAN TGA26-350 buses. Used MAN trucks come in dropside, box body, refrigerated and curtain side configurations, and our MAN stock changes often, so check the vehicles below or contact us for current availability.',
      },
      {
        question: 'Do you sell used MAN buses?',
        answer:
          'Yes. We have sold MAN TGA26-350 71-seater buses with De Haan Challenger bodies from our Boksburg branch. Contact us to check which MAN buses are in stock now.',
      },
      {
        question: 'How much does a used MAN truck cost?',
        answer:
          'It depends on the model, year, mileage and body. The summary at the top of this page shows the starting price of the MAN trucks we have in stock today. For comparison, MAN dealer CFAO Mobility lists a new MAN TGM from R1 811 250.',
      },
      {
        question: 'Where can I view MAN trucks in Gauteng?',
        answer:
          'Every MAN truck and bus we sell can be viewed at our Alberton or Boksburg branch in Gauteng. Each listing shows its branch, and our team can confirm the viewing location before you visit.',
      },
      {
        question: 'Are MAN truck spares available?',
        answer:
          'For factory MAN parts, contact a MAN dealer. Our spares team can also source specific parts on request, so contact us with the part you need.',
      },
    ],
  },
  'mercedes-benz': {
    metaDescription:
      'Browse used Mercedes-Benz trucks for sale in Gauteng, including Atego rigid trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Mercedes-Benz trucks in Gauteng, including Atego rigid trucks.',
    heroIntro:
      'Browse our range of used Mercedes-Benz rigid trucks, including the Atego. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Mercedes-Benz Trucks: Used Atego Trucks in Gauteng',
    about: [
      'Mercedes-Benz Trucks South Africa’s [current truck range](https://www.mercedes-benz-trucks.co.za/trucks/all-trucks) is the Actros, the Arocs and the Unimog. The Atego is not part of that range, so the Atego trucks we sell are used units.',
      'Mercedes-Benz Trucks [markets the Atego for distribution haulage](https://www.mercedes-benz-trucks.com/int/en/trucks/atego-distribution.html). Our recent Mercedes-Benz stock includes a 2012 Atego 1318 with a dropside body, rated at 8 tons, with 308 000 km on the clock. It has been refurbished inside and out, fully serviced, and is sold with a COF.',
      'Compare it with other makes on our [8 to 9 ton trucks](/tonnage/8-to-9-ton) and [dropside trucks](/body-types/dropside-trucks) pages. Our spares team can source [truck spares](/spares) on request, and we handle the paperwork for [exports to other African countries](/guides/finance-trade-ins-export).',
    ],
    whyHeading: 'Why Choose a Mercedes-Benz Truck?',
    whyPoints: [
      'Actros, Arocs and Unimog sold new in South Africa',
      'Atego built for distribution haulage',
      'Recent Atego stock refurbished and sold with a COF',
      'Viewing at our Alberton or Boksburg branch',
      'Export paperwork handled for African buyers',
    ],
    stockIntro: 'Every Mercedes-Benz truck currently in stock at our Gauteng branches.',
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'What Mercedes-Benz truck models do you sell?',
        answer:
          'We sell used Mercedes-Benz rigid trucks at our Alberton and Boksburg branches in Gauteng. Our recent stock includes a 2012 Atego 1318 dropside truck. Used Mercedes-Benz trucks come in dropside, box body, refrigerated and curtain side configurations, and our stock changes often, so check the trucks below or contact us for current availability.',
      },
      {
        question: 'Can I still buy a Mercedes-Benz Atego in South Africa?',
        answer:
          'Yes, as a used truck. Mercedes-Benz Trucks South Africa’s current range is the Actros, Arocs and Unimog, so the Atego trucks we sell are used units. Check our stock below for the Atego models we have now.',
      },
      {
        question: 'How much does a used Mercedes-Benz truck cost?',
        answer:
          'It depends on the model, year, mileage and body. The summary at the top of this page shows the starting price, including VAT, of the Mercedes-Benz trucks we have in stock today.',
      },
      {
        question: 'Where can I view Mercedes-Benz trucks in Gauteng?',
        answer:
          'Every Mercedes-Benz truck we sell can be viewed at our Alberton or Boksburg branch in Gauteng. Our team can confirm which branch a truck is at before you visit.',
      },
      {
        question: 'Are Mercedes-Benz truck spares available?',
        answer:
          'For factory Mercedes-Benz parts, contact a Mercedes-Benz Trucks dealer. Our spares team can also source specific parts on request, and we list tested truck engines and gearboxes on our spares page.',
      },
    ],
  },
  tata: {
    metaDescription:
      'Browse used Tata trucks for sale in Gauteng. Tata LPT 709, 912, 1615 & more. Quality used rigid trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Tata trucks in Gauteng. Quality used rigid trucks available at our Alberton or Boksburg branches.',
    heroIntro:
      'Browse our range of used Tata rigid trucks. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Tata Trucks — Value-Driven Commercial Transport',
    about: [
      'Tata Motors is one of India’s largest commercial vehicle manufacturers with a growing presence in South Africa. Tata trucks are known for competitive pricing, solid build quality and good parts availability.',
      'The Tata LPT range covers light- to medium-duty transport needs including dropside, box body and chassis cab configurations. Tata offers strong value for budget-conscious buyers.',
    ],
    whyHeading: 'Why Choose a Tata Truck?',
    whyPoints: [
      'Competitive pricing and good value',
      'Solid build quality',
      'Growing SA dealer and parts network',
      'Suitable for light- to medium-duty work',
    ],
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'Does A-Z Truck Sales sell used Tata trucks?',
        answer:
          'Yes, we stock used Tata trucks including LPT and other models. Tata offers good value in the light- to medium-duty truck segment with competitive pricing and strong parts availability.',
      },
      {
        question: 'What Tata truck models do you sell?',
        answer:
          'We sell used Tata rigid trucks in dropside, box body and other configurations suitable for light- to medium-duty transport.',
      },
      {
        question: 'Why buy a used Tata truck from A-Z?',
        answer:
          'Tata trucks offer excellent value, solid build quality and good parts availability in South Africa. Our team can help you find the right model for your payload and budget.',
      },
      {
        question: 'Are Tata truck spares available in South Africa?',
        answer:
          'Yes, Tata has a growing dealer and parts network in South Africa with good availability for common service items.',
      },
    ],
  },
  toyota: {
    metaDescription:
      'Browse used Toyota trucks for sale in Gauteng. Toyota Dyna, Hino & more. Quality used rigid trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Toyota trucks in Gauteng. Quality used rigid trucks available at our Alberton or Boksburg branches.',
    heroIntro:
      'Browse our range of used Toyota light-duty trucks. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Toyota Trucks — Legendary Reliability',
    about: [
      'Toyota is South Africa’s most trusted automotive brand, and their commercial vehicles carry the same reputation for reliability, durability and excellent parts availability.',
      'The Toyota Dyna is a popular light-duty truck for city delivery, service vehicles and light commercial transport. Toyota trucks offer strong resale value and the peace of mind that comes with the largest dealer network in the country.',
    ],
    whyHeading: 'Why Choose a Toyota Truck?',
    whyPoints: [
      'Legendary Toyota reliability',
      'Largest dealer and parts network in SA',
      'Strong resale value',
      'Ideal for light-duty delivery and service work',
    ],
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'Does A-Z Truck Sales sell used Toyota trucks?',
        answer:
          'Yes, we stock used Toyota trucks including the Dyna and other light-duty commercial models. Toyota is known for reliability and excellent parts availability in South Africa.',
      },
      {
        question: 'What Toyota truck models do you sell?',
        answer:
          'We sell used Toyota Dyna and other light-duty trucks in dropside, box body and other configurations.',
      },
      {
        question: 'Why buy a used Toyota truck from A-Z?',
        answer:
          'Toyota trucks offer legendary reliability, strong resale value and the best parts availability in South Africa. They are ideal for light-duty delivery and service work.',
      },
      {
        question: 'Are Toyota truck spares easy to find?',
        answer:
          'Toyota has the largest dealer and parts network in South Africa. Spares for Toyota commercial vehicles are widely available.',
      },
    ],
  },
  hyundai: {
    metaDescription:
      'Browse used Hyundai trucks for sale in Gauteng. Hyundai HD & light-duty trucks. Quality used rigid trucks. Visit our Alberton or Boksburg branch.',
    socialDescription:
      'Shop used Hyundai trucks in Gauteng. Quality used rigid trucks available at our Alberton or Boksburg branches.',
    heroIntro:
      'Browse our range of used Hyundai light-duty trucks. Every vehicle is available for viewing at our Alberton or Boksburg branch.',
    aboutHeading: 'Hyundai Trucks — Modern, Reliable, Affordable',
    about: [
      'Hyundai has established itself as a trusted commercial vehicle brand in South Africa, known for modern design, reliable performance and competitive pricing.',
      'The Hyundai HD series covers light-duty transport needs including dropside, box body and other configurations. Hyundai trucks offer good fuel efficiency and a comfortable driving experience.',
    ],
    whyHeading: 'Why Choose a Hyundai Truck?',
    whyPoints: [
      'Modern design and features',
      'Competitive pricing',
      'Good fuel efficiency',
      'Growing SA dealer and parts network',
    ],
    guides: ['buying-guide', 'what-to-check-before-buying', 'cof-ready-trucks'],
    faqs: [
      {
        question: 'Does A-Z Truck Sales sell used Hyundai trucks?',
        answer:
          'Yes, we stock used Hyundai trucks including HD and light-duty models. Hyundai offers good value and reliable performance in the light- to medium-duty segment.',
      },
      {
        question: 'What Hyundai truck models do you sell?',
        answer:
          'We sell used Hyundai HD series and other light-duty trucks in dropside, box body and other configurations.',
      },
      {
        question: 'Why buy a used Hyundai truck from A-Z?',
        answer:
          'Hyundai trucks offer competitive pricing, modern design and good parts availability. Our team can help you find the right model for your needs.',
      },
      {
        question: 'Are Hyundai truck spares available in South Africa?',
        answer:
          'Yes, Hyundai has a growing dealer and parts network in South Africa with good availability for commercial vehicle spares.',
      },
    ],
  },
} satisfies Record<BrandSlug, BrandPageContent>

export type BrandPage = BrandRoute & BrandPageContent

export function getBrandPage(slug: string): BrandPage | undefined {
  const route = BRAND_ROUTES.find((b) => b.slug === slug)
  if (!route) return undefined
  return { ...route, ...BRAND_CONTENT[route.slug] }
}
