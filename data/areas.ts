import { regions } from "./locations";

// Area pages. One per region, together covering every town in data/locations.ts.
// Each says something true and useful about having a car looked after there. They are not the same
// page with the place name swapped: Google treats that as doorway pages.
// A town earns its own page once there are real jobs, photos and reviews from it.

export type Area = {
  slug: string;
  region: string;               // must match a name in data/locations.ts
  name: string;                 // as used in headings
  seoTitle: string;
  seoDescription: string;
  intro: string;
  notes: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

export const areas: Area[] = [
  {
    slug: "east-london",
    region: "East London",
    name: "East London",
    seoTitle: "Mobile Mechanic in East London, 7am to Midnight",
    seoDescription: "Mobile mechanic across East London: batteries, servicing, brakes, diagnostics and remaps at your home or work. Ilford, Barking, Stratford, Walthamstow and more.",
    intro: "Servicing, brakes, batteries, diagnostics and remaps, done where your car is parked. East London is home ground for us, so it's also where we can usually get to you quickest.",
    notes: [
      { title: "Short trips are hard on cars", text: "A lot of East London driving is a few miles at a time. That keeps a battery from fully charging and stops a diesel's exhaust filter from cleaning itself. If yours struggles to start or shows a DPF light, that's often why." },
      { title: "Parking on the street", text: "Tell us how the car is parked when you get in touch: driveway, car park or street. If it's in a residents' bay or a controlled zone, let us know the restrictions so we can plan the visit around them." },
      { title: "Buying a car around here", text: "All of East London is inside the ULEZ. Before you buy a used car, check its number plate on the Transport for London website. We can meet you at the seller's and check the car itself." },
    ],
    faqs: [
      { question: "Can you work on a car parked on the street in East London?", answer: "Often, yes, but it depends on the job, the road and the parking restrictions. Tell us where the car is and we'll say what's possible before you book." },
      { question: "How quickly can you get to me in East London?", answer: "For a flat battery close to Ilford we're usually with you within 90 minutes. Servicing, brakes and remaps are booked for a time that suits you, between 7am and midnight." },
    ],
  },
  {
    slug: "romford-havering",
    region: "Romford and Havering",
    name: "Romford and Havering",
    seoTitle: "Mobile Mechanic in Romford, Hornchurch & Upminster",
    seoDescription: "Mobile mechanic in Romford and across Havering: car servicing, brake pads, batteries, diagnostics and remaps on your driveway. 7am to midnight, fixed prices.",
    intro: "Your car serviced, repaired or remapped on your own driveway in Romford, Hornchurch, Upminster, Rainham and the rest of Havering. No drop-off, no lift home, no waiting room.",
    notes: [
      { title: "Made for a driveway", text: "Flat, off-road parking is the easiest place to work on a car. If you have a driveway or a garage forecourt, most of what we do can happen while you're indoors." },
      { title: "A12, A127 and M25 miles", text: "Commuting on fast roads is kinder to an engine than town driving, but the miles add up. Many cars here reach their service by mileage before they reach it by date, so check both." },
      { title: "Havering is in the ULEZ", text: "It surprises people, but the zone covers every London borough, Havering included. Check any car you're thinking of buying on the Transport for London website first." },
    ],
    faqs: [
      { question: "Do you cover all of Havering?", answer: "Yes: Romford, Collier Row, Gidea Park, Harold Wood, Hornchurch, Elm Park, Upminster and Rainham." },
      { question: "Can you service my car while I'm working from home?", answer: "Yes, that's the idea. We need the keys and a safe, flat place to work, and you carry on with your day." },
    ],
  },
  {
    slug: "essex",
    region: "Essex",
    name: "Essex",
    seoTitle: "Mobile Mechanic in Essex: Basildon, Brentwood, Harlow",
    seoDescription: "Mobile mechanic in Essex: Basildon, Brentwood, Harlow, Grays, Loughton, Billericay and more. Servicing, brakes, batteries, diagnostics and remaps at your door.",
    intro: "From Loughton and Harlow across to Basildon and Grays, we bring the work to your home or workplace. One visit can cover more than one job, which makes sense when the garage is a drive away.",
    notes: [
      { title: "Longer distances, more wear", text: "Essex cars tend to do real mileage on the A12, A13, A127 and M11. Tyres, brakes and oil all wear by the mile, so a car can need attention well before its next birthday." },
      { title: "Driving into London?", text: "Most of Essex is outside the ULEZ, but Havering, Redbridge and the rest of London are inside it. If you cross the boundary in an older car, check its number plate with Transport for London so you're not caught out." },
      { title: "Remaps on your driveway", text: "After more power or better economy? We check the car's health first, tune it where it's parked and check it again afterwards." },
    ],
    faqs: [
      { question: "Which parts of Essex do you cover?", answer: "Towns within about 20 miles of Ilford, including Loughton, Epping, Harlow, Brentwood, Billericay, Basildon, Wickford, Grays and Tilbury. A little further out? Ask us on WhatsApp." },
      { question: "Can you do several jobs in one visit?", answer: "Yes. Add them all to your request and we'll confirm the price for the lot before we book." },
    ],
  },
  {
    slug: "north-london-hertfordshire",
    region: "North London and Hertfordshire",
    name: "North London and Hertfordshire",
    seoTitle: "Mobile Mechanic in Enfield, Barnet & Hertfordshire",
    seoDescription: "Mobile mechanic across North London and Hertfordshire: Enfield, Barnet, Tottenham, Cheshunt, Potters Bar and Hatfield. Servicing, brakes, batteries and remaps.",
    intro: "We cover Enfield, Barnet, Tottenham and the North London boroughs, and cross into Hertfordshire for Cheshunt, Potters Bar, Hatfield, Hertford and Ware.",
    notes: [
      { title: "Two sides of a boundary", text: "Enfield and Barnet are inside the ULEZ. Cheshunt, Potters Bar and Hatfield are not. If you live near the line, a car that's fine at home can still cost you on the school run, so check the number plate first." },
      { title: "The A10 and A406 crawl", text: "Stop-start traffic wears brake pads faster than open roads do. If yours squeal at low speed, get them looked at before they reach the metal." },
      { title: "Book your slot", text: "This side of our area is a longer trip for us, so it's best to book a time. We're out from 7am until midnight, so evenings after work are fine." },
    ],
    faqs: [
      { question: "Do you come out to Hertfordshire?", answer: "Yes. We cover Cheshunt, Hoddesdon, Hertford, Ware, Hatfield and Potters Bar." },
      { question: "Can you come in the evening?", answer: "Yes. We work from 7am to midnight, seven days a week. Tell us when you're home and we'll offer a time." },
    ],
  },
  {
    slug: "south-east-london-kent",
    region: "Central, South East London and Kent",
    name: "South East London and Kent",
    seoTitle: "Mobile Mechanic: Bromley, Croydon, Dartford & Gravesend",
    seoDescription: "Mobile mechanic across South East London and Kent: Greenwich, Bromley, Croydon, Bexleyheath, Dartford and Gravesend. Servicing, brakes, batteries and remaps.",
    intro: "We cross the river too. Greenwich, Bromley, Croydon, Bexleyheath and Sidcup are all in our area, and so are Dartford, Swanley and Gravesend in Kent. We also cover central London.",
    notes: [
      { title: "There's a river in the way", text: "We come from the north side of the Thames, so traffic at the tunnels and the Dartford Crossing affects our arrival time. Booking a slot works better here than a last-minute call." },
      { title: "Crossing it yourself", text: "The Dartford Crossing and the Blackwall and Silvertown tunnels all charge at certain times. If we can do the job at your home or work, that's one trip you don't have to make." },
      { title: "Hills and stop-start", text: "Between the hills around Crystal Palace, Bromley and Eltham and the South Circular traffic, brakes work hard here. Grinding or a soft pedal needs checking straight away." },
    ],
    faqs: [
      { question: "Do you cover Kent?", answer: "The part closest to London: Dartford, Bluewater, Swanley and Gravesend. For anywhere further, ask us on WhatsApp." },
      { question: "Will I pay extra because I'm south of the river?", answer: "You'll always have your exact price before you book. Send us your reg and postcode and we'll confirm it on WhatsApp." },
    ],
  },
  {
    slug: "west-london",
    region: "West London",
    name: "West London",
    seoTitle: "Mobile Mechanic in West London: Harrow, Ealing, Wembley",
    seoDescription: "Mobile mechanic in Wembley, Harrow, Ealing, Richmond, Kingston and Wimbledon. Servicing, brakes, diagnostics and ECU remaps at your home or work.",
    intro: "Wembley, Harrow, Ealing, Richmond, Kingston and Wimbledon are at the edge of our area. We come out for booked jobs, and it's a good place to combine a few in one visit.",
    notes: [
      { title: "Best for planned work", text: "This is our longest journey, so servicing, diagnostics, inspections and remaps suit it well. If you've broken down and need someone in the next hour, a local service will probably reach you sooner." },
      { title: "Make the trip count", text: "A service and a brake check, or an engine and gearbox remap together, means one visit instead of two." },
      { title: "Buying from a West London seller?", text: "You don't need to live here. If the car you want is for sale in West London, we can meet you there and check it before you hand over any money." },
    ],
    faqs: [
      { question: "Do you do emergency call-outs in West London?", answer: "Ask us, but be ready for a longer wait than in East London. For planned work we'll agree a time that suits you." },
      { question: "Can you remap my car in West London?", answer: "Yes, at your home or work. Send your reg first so we can check that your car can be tuned and confirm the price." },
    ],
  },
];

export const areaTowns = (area: Area) => {
  const towns = regions.find((r) => r.name === area.region)?.towns ?? [];
  return area.slug === "east-london" ? ["Ilford", ...towns] : towns;
};

export const areaHref = (region: string) => {
  const area = areas.find((a) => a.region === region);
  return area ? `/areas/${area.slug}` : "/areas";
};
