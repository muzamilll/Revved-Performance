// Town pages at /mobile-mechanic/<slug>. Only towns people search for ("mobile mechanic <town>",
// Semrush UK, Dec 2026) and that are inside the 20-mile area get a page.
// Every entry must say something true and specific to that town. Never add a town by copying
// another one and swapping the name: search engines treat that as spam. No job or arrival-time
// claims here unless Rayyan confirms them.

export type Town = {
  slug: string;
  name: string;
  miles: number;            // from Ilford, straight line, rounded
  postcodes: string;
  nearby: string[];         // neighbourhoods and places next door, as text
  ulez: boolean;            // inside London's ULEZ (all London boroughs)
  intro: string;
  local: { title: string; body: string[] };
  faqs: { question: string; answer: string }[];
  neighbours: string[];     // slugs of other town pages
};

const allTowns: Town[] = [
  {
    slug: "ilford", name: "Ilford", miles: 0, postcodes: "IG1 to IG6", ulez: true,
    nearby: ["Gants Hill", "Seven Kings", "Goodmayes", "Newbury Park", "Barkingside", "Redbridge"],
    intro: "Ilford is the centre of our area. Servicing, brake pads, batteries and diagnostics, done at your home or work.",
    local: {
      title: "Where the car is parked matters.",
      body: [
        "Much of Ilford is terraced streets, with some front gardens turned into parking and permit bays outside. We need safe, level space around the car, and a driveway or private car park is best. Tell us how yours is parked and we'll say whether it works before you book.",
        "If you take the Elizabeth line in and leave the car at home all day, that's a good time for a service.",
      ],
    },
    faqs: [
      { question: "Which parts of Ilford do you cover?", answer: "All of it: Gants Hill, Seven Kings, Goodmayes, Newbury Park, Barkingside and Redbridge, across IG1 to IG6. Our whole area is measured from Ilford." },
      { question: "I only have street parking. Can you still come?", answer: "Ask us first. A driveway or private car park is best, and it depends on the job. We'll tell you before you book." },
    ],
    neighbours: ["barking", "romford", "stratford", "dagenham"],
  },
  {
    slug: "romford", name: "Romford", miles: 5, postcodes: "RM1 to RM7", ulez: true,
    nearby: ["Gidea Park", "Harold Wood", "Harold Hill", "Collier Row", "Rush Green", "Hornchurch"],
    intro: "Car servicing, brake pads, batteries and diagnostics at your home or work in Romford, from Collier Row to Harold Wood.",
    local: {
      title: "Room on the drive helps.",
      body: [
        "Many homes around Gidea Park, Collier Row and Harold Wood have their own drive, which is the easiest place for us to work.",
        "If you drive the A12 or the A127 every day, the miles add up. Mention your yearly mileage when you ask about a service, as it helps us tell you whether interim or full makes sense.",
      ],
    },
    faqs: [
      { question: "Do you cover Hornchurch and Harold Hill too?", answer: "Yes. We cover the RM postcodes around Romford, including Hornchurch, Harold Hill, Gidea Park, Collier Row and Rush Green." },
      { question: "Can you come to my workplace in Romford?", answer: "Yes, if there's somewhere to park and your employer is happy with it. A private car park is best." },
    ],
    neighbours: ["dagenham", "brentwood", "ilford", "barking"],
  },
  {
    slug: "barking", name: "Barking", miles: 1, postcodes: "IG11", ulez: true,
    nearby: ["Barking Riverside", "Upney", "Creekmouth", "Thames View", "Becontree"],
    intro: "Batteries, brakes, servicing and diagnostics at your door in Barking, including the flats and new-build car parks.",
    local: {
      title: "Car parks and gated blocks.",
      body: [
        "Barking has a lot of newer flats, especially towards Barking Riverside, where the car lives in a shared or underground car park. Check that your building allows work on cars there, and tell us about any gate code or height limit.",
        "Have a van? Send the reg and we'll tell you what we can do and the price.",
      ],
    },
    faqs: [
      { question: "Can you work in an underground car park?", answer: "It depends on the building's rules, the light and the space. Send us a photo on WhatsApp and we'll tell you before you book." },
      { question: "Do you cover Barking Riverside?", answer: "Yes, Barking Riverside, Thames View, Upney and the rest of IG11." },
    ],
    neighbours: ["dagenham", "ilford", "stratford", "romford"],
  },
  {
    slug: "dagenham", name: "Dagenham", miles: 3, postcodes: "RM8, RM9 and RM10", ulez: true,
    nearby: ["Becontree", "Dagenham Heathway", "Chadwell Heath", "Beam Park", "Rainham"],
    intro: "A mobile mechanic for Dagenham: servicing, front brake pads, batteries and fault checks where the car is parked.",
    local: {
      title: "Evenings are fine.",
      body: [
        "On the Becontree estate, many front gardens have become off-street parking, which gives us space to work close to the house.",
        "We work from 7am to midnight, so a service or a diagnostic check can happen in the evening rather than costing you a working day.",
      ],
    },
    faqs: [
      { question: "Can you come after work?", answer: "Yes. We work until midnight. Send your reg, postcode and a few times that suit you." },
      { question: "Do you cover Chadwell Heath and Rainham?", answer: "Yes, both, along with Becontree and Dagenham Heathway." },
    ],
    neighbours: ["barking", "romford", "ilford", "dartford"],
  },
  {
    slug: "stratford", name: "Stratford", miles: 4, postcodes: "E15 and E20", ulez: true,
    nearby: ["Maryland", "Forest Gate", "West Ham", "Leyton", "Hackney Wick", "Bow"],
    intro: "Batteries, brakes, servicing and diagnostics in Stratford, without giving up a day to get the car to a garage.",
    local: {
      title: "The car that only comes out at weekends.",
      body: [
        "With this many trains, a lot of Stratford cars sit for days between drives. That's hard on a battery, and it's a common reason for a car that won't start on a Saturday. Short trips are also hard on a diesel's particulate filter.",
        "If your car is in a residents' car park around East Village or the High Street, tell us the access rules first. If it's on the street, ask us first.",
      ],
    },
    faqs: [
      { question: "My car has sat for weeks and won't start. What do I need?", answer: "Often just a jump-start, £45. If the battery no longer holds charge, we can fit a new one. We'll tell you which it is before you pay for a battery." },
      { question: "Which postcodes near Stratford do you cover?", answer: "E15 and E20, plus Forest Gate, Leyton, West Ham, Bow and the rest of East London." },
    ],
    neighbours: ["walthamstow", "ilford", "barking", "croydon"],
  },
  {
    slug: "walthamstow", name: "Walthamstow", miles: 4, postcodes: "E17", ulez: true,
    nearby: ["Highams Park", "Chingford", "Leyton", "Leytonstone", "Wood Street", "Blackhorse Road"],
    intro: "Servicing, brake pads, batteries and diagnostics at your home or work in Walthamstow, E17.",
    local: {
      title: "Narrow streets, low traffic roads.",
      body: [
        "Most of Walthamstow is Victorian terraces with on-street parking, and some roads are closed to through traffic. Give us the full address with any access notes, so we arrive from the right end.",
        "Town driving means a lot of braking. If you hear squealing at low speed, have the pads looked at before they wear into the discs.",
      ],
    },
    faqs: [
      { question: "Can you change brake pads on the street?", answer: "A driveway or private car park is best. If yours is on the street, ask us first." },
      { question: "Do you cover Chingford and Leyton?", answer: "Yes, along with Highams Park, Leytonstone and Wood Street." },
    ],
    neighbours: ["stratford", "enfield", "ilford", "barking"],
  },
  {
    slug: "brentwood", name: "Brentwood", miles: 11, postcodes: "CM13, CM14 and CM15", ulez: false,
    nearby: ["Shenfield", "Hutton", "Warley", "Pilgrims Hatch", "Ingatestone", "Doddinghurst"],
    intro: "Your car serviced, checked or fixed on your drive in Brentwood, Shenfield and the villages around them.",
    local: {
      title: "While you're on the train.",
      body: [
        "If you commute from Brentwood or Shenfield, the car often waits at home all day. Agree the job and the price on WhatsApp, and we can work on it while you're in London.",
        "Buying a used car locally? We can meet you at the seller's, scan it for faults and check it over before you pay. That's our pre-purchase inspection, £99.",
      ],
    },
    faqs: [
      { question: "Do I pay extra because I'm in Essex?", answer: "No. Brentwood is inside our area and the visit is included. We confirm your exact price from the reg before you book." },
      { question: "Do you go out to the villages?", answer: "Yes: Hutton, Ingatestone, Doddinghurst, Pilgrims Hatch and others within 20 miles of Ilford." },
    ],
    neighbours: ["romford", "basildon", "harlow", "dagenham"],
  },
  {
    slug: "basildon", name: "Basildon", miles: 18, postcodes: "SS13 to SS16", ulez: false,
    nearby: ["Laindon", "Langdon Hills", "Pitsea", "Vange", "Billericay", "Wickford"],
    intro: "Mobile servicing, brake pads, batteries and diagnostics in Basildon, Laindon, Pitsea and Billericay.",
    local: {
      title: "Get two jobs done in one visit.",
      body: [
        "Basildon is towards the edge of our area, so it's worth putting jobs together. A service and front pads, or a diagnostic check on a second car, can share one visit. List everything in one message.",
        "In estates where parking is in a separate garage block or bay, tell us how far the car is from the house and whether there's room around it.",
      ],
    },
    faqs: [
      { question: "Is Basildon definitely inside your area?", answer: "Yes. It's about 18 miles from Ilford and we cover 20. If you're further east, towards Southend, ask us first." },
      { question: "Can you look at two cars in one visit?", answer: "Yes. Send both registrations and what each car needs, and we'll confirm the price for each." },
    ],
    neighbours: ["brentwood", "romford", "dartford", "dagenham"],
  },
  {
    slug: "harlow", name: "Harlow", miles: 15, postcodes: "CM17 to CM20", ulez: false,
    nearby: ["Old Harlow", "Church Langley", "Potter Street", "Epping", "Sawbridgeworth", "Roydon"],
    intro: "A mobile mechanic for Harlow and Epping: servicing, brakes, batteries and diagnostics at your home or work.",
    local: {
      title: "M11 miles add up.",
      body: [
        "If you're up and down the M11 for work, you can reach a service interval well before the year is out. Tell us your mileage and when it was last done, and we'll say whether it's due.",
        "Work on one of Harlow's business parks? We can do the job in the car park while you're at your desk, as long as the site allows it.",
      ],
    },
    faqs: [
      { question: "Do you cover Old Harlow and Church Langley?", answer: "Yes, all of CM17 to CM20, as well as Epping and Sawbridgeworth." },
      { question: "Can you service several company vehicles in Harlow?", answer: "Yes. Tell us how many, with the registrations, and we'll plan the visit around when they're free." },
    ],
    neighbours: ["enfield", "brentwood", "walthamstow", "romford"],
  },
  {
    slug: "dartford", name: "Dartford", miles: 10, postcodes: "DA1 and DA2", ulez: false,
    nearby: ["Crayford", "Stone", "Greenhithe", "Wilmington", "Swanscombe", "Bexleyheath"],
    intro: "Servicing, brake pads, batteries and diagnostics across Dartford, Greenhithe and Crayford.",
    local: {
      title: "Yes, we come south of the river.",
      body: [
        "Dartford is inside our 20 miles, on the Kent side of the Thames. The same goes for Greenhithe, Stone and Crayford.",
        "Dartford itself is outside London's ULEZ, but Crayford and Bexleyheath are inside it. If you're buying an older diesel to use on both sides, check its emissions standard before anything else. We can check the rest of the car at the seller's.",
      ],
    },
    faqs: [
      { question: "Do you cover Kent?", answer: "The part within 20 miles of Ilford, which includes Dartford, Greenhithe, Swanley and Gravesend. Further out, ask us on WhatsApp." },
      { question: "Can you check a car I'm buying in Dartford?", answer: "Yes. A pre-purchase inspection is £99. Give us the seller's postcode and your viewing time." },
    ],
    neighbours: ["dagenham", "croydon", "basildon", "barking"],
  },
  {
    slug: "enfield", name: "Enfield", miles: 9, postcodes: "EN1, EN2 and EN3", ulez: true,
    nearby: ["Enfield Town", "Ponders End", "Edmonton", "Palmers Green", "Winchmore Hill", "Cheshunt"],
    intro: "Car servicing, front brake pads, batteries and diagnostics at your home or work in Enfield and Edmonton.",
    local: {
      title: "Stop-start traffic, stop-start batteries.",
      body: [
        "Queues on the A10 and the North Circular are what stop-start systems were made for, and they work the battery hard. If your car no longer cuts out at the lights, the battery may be getting weak.",
        "Cars with stop-start need an AGM or EFB battery. We fit the right type and register it to the car: £219 for most.",
      ],
    },
    faqs: [
      { question: "My stop-start has stopped working. Is it the battery?", answer: "It can be. Many cars switch the feature off when the battery is weak, but there are other causes. A battery health check is £20." },
      { question: "Do you cover Edmonton and Cheshunt?", answer: "Yes, and Palmers Green, Winchmore Hill and Ponders End." },
    ],
    neighbours: ["walthamstow", "harlow", "stratford", "ilford"],
  },
  {
    slug: "croydon", name: "Croydon", miles: 15, postcodes: "CR0 and CR2", ulez: true,
    nearby: ["South Croydon", "Addiscombe", "Thornton Heath", "Purley", "Selhurst", "Shirley"],
    intro: "Mobile servicing, brake pads, batteries and diagnostics in Croydon, agreed on WhatsApp before we set off.",
    local: {
      title: "Plan it, then forget it.",
      body: [
        "We cross London to reach Croydon, so it suits planned work best: a service, brake pads or a pre-purchase check. Send a few times that suit you.",
        "Shirley and South Croydon have plenty of driveways. Nearer the centre, parking is mostly controlled bays or residents' car parks, so tell us which it is.",
      ],
    },
    faqs: [
      { question: "Do you do same-day work in Croydon?", answer: "It depends on the day and the job. Message us with your postcode and we'll tell you whether we can." },
      { question: "Is the price higher for South London?", answer: "No. Croydon is inside our area and the visit is included. We confirm yours from the reg before you book." },
    ],
    neighbours: ["dartford", "stratford", "barking", "ilford"],
  },
];

// Live now. The rest are written but switched off: each goes live when there's a real job, photo
// or review from that town to put on it. Thin town pages in bulk can hurt the whole site.
const LIVE = ["ilford", "romford", "barking", "dagenham", "basildon", "croydon"];
export const towns = allTowns.filter((t) => LIVE.includes(t.slug));

// Up to four other live town pages, the closest ones first
export const nearbyTowns = (town: Town) =>
  [...towns].filter((t) => t.slug !== town.slug)
    .sort((a, b) => Number(town.neighbours.includes(b.slug)) - Number(town.neighbours.includes(a.slug)))
    .slice(0, 4);

export const getTown = (slug: string) => towns.find((t) => t.slug === slug);

// Town name → its page, for the area lists
export const townPages: Record<string, string> = Object.fromEntries(towns.map((t) => [t.name, `/mobile-mechanic/${t.slug}`]));
