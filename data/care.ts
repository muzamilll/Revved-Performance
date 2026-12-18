import { CareCategory } from "../types";

// Everyday car care: the four categories and their published prices.
// Prices follow the Revved price sheet (Google Sheet on info@revved.uk, 22 Nov 2026).
// All-in pricing (agreed with Rayyan, Dec 2026): one price for most cars covering parts, labour and the visit.
// Bigger cars and extras are priced from the reg on WhatsApp before booking. Promise: "We come to you. No surprises."
// Each category has a landing page at /<slug>. Each job id is also an enquiry choice.
// Still to come from Rayyan: battery prices by type, the 90-minute postcodes,
// the parts and labour warranty, and the street parking answer. Nothing here claims them.

const WHEN_TO_PAY = {
  question: "When do I pay?",
  answer: "Usually when the job is done. If parts need ordering for your car, we agree that with you on WhatsApp first, including any deposit.",
};

const WHERE_IS_IT_DONE = {
  question: "Where is the work done?",
  answer: "At your home or workplace across East London & Essex. Let us know whether the car is on a driveway, in a private car park or on the street.",
};

export const careCategories: CareCategory[] = [
  {
    slug: "batteries",
    trustLine: ["Usually with you within 90 minutes", "3-year battery warranty", "Day or night"],
    name: "Batteries",
    cardSummary: "Fitting, testing and help when your car won't start.",
    cardPrice: "£219 fitted",
    cardPriceNote: "Most cars. Battery and fitting included",
    primaryJobId: "battery-replacement",
    heroTitle: "A new car battery, fitted at your door.",
    heroIntro: "A new battery brought to your home or work and fitted there. Flat battery? We'll jump-start it, day or night.",
    heroPrice: "£219 fitted",
    heroPriceNote: "For most cars: battery, fitting and registration included. Send your reg and we'll confirm your exact price before we book. We come to you. No surprises.",
    jobsHeading: "Battery jobs and prices",
    jobs: [
      {
        id: "battery-replacement",
        name: "Stop-start battery, fitted",
        price: "£219",
        basis: "£219 for most cars: the battery, fitting, registration to the car and taking the old one away. Larger batteries are priced from your reg before we book. 3-year warranty.",
        description: "For most cars from the last 10 years. A new AGM or EFB battery supplied, fitted where the car is parked and registered to the car, with a 3-year warranty. Larger batteries, such as BMW boot batteries, are priced from your reg.",
        includesLabel: "Free with every fitting",
        includes: [
          "Charging-system check",
          "Coolant and antifreeze check",
          "Tyre tread and pressure check",
          "Lights and wipers check",
          "Screenwash top-up",
        ],
      },
      {
        id: "battery-standard",
        name: "Standard battery, fitted",
        price: "From £149",
        basis: "From £149: the battery, fitting and taking the old one away. 3-year warranty.",
        description: "For cars without stop-start. A new battery supplied and fitted where the car is parked, with a 3-year warranty.",
        includesLabel: "Free with every fitting",
        includes: [
          "Charging-system check",
          "Coolant and antifreeze check",
          "Tyre tread and pressure check",
          "Lights and wipers check",
          "Screenwash top-up",
        ],
      },
      {
        id: "emergency-jump-start",
        name: "Emergency jump-start",
        price: "£45",
        basis: "£45.",
        tag: "Day or night",
        description: "Flat battery? We come to the car and get it started. If the battery's had it, we can fit a new one there and then.",
      },
      {
        id: "battery-health-check",
        name: "Battery health check",
        price: "£20",
        basis: "£20.",
        description: "A test of the battery's condition, so you know whether it needs replacing before it lets you down.",
      },
      {
        id: "alternator-check",
        name: "Alternator and charging check",
        price: "£35",
        basis: "£35.",
        description: "Checks the car is charging its battery properly. Worth doing if batteries keep going flat.",
      },
      {
        id: "battery-registration",
        name: "Battery registration and BMS reset",
        price: "£40",
        basis: "£40.",
        description: "Already have a new battery? Many newer cars need it registered so they charge it correctly. Included in our stop-start battery price.",
      },
      {
        id: "starting-system-diagnosis",
        name: "Starting-system diagnosis",
        price: "£40",
        basis: "£40.",
        description: "For a car that won't start when the battery isn't the cause, such as the starter motor or wiring.",
      },
    ],
    signsHeading: "Signs your battery is on its way out",
    signs: [
      { title: "Slow to start", text: "The engine turns over sluggishly, especially on cold mornings." },
      { title: "Clicking, then nothing", text: "A click when you turn the key or press start, but the engine doesn't turn." },
      { title: "Battery light on", text: "The battery warning stays on after starting. It can be the battery or the charging." },
      { title: "Stop-start has stopped", text: "Many cars switch stop-start off when the battery is getting weak." },
      { title: "Getting on for 5 years", text: "Most car batteries last around four to five years. Older ones fail without much warning." },
    ],
    explainer: {
      eyebrow: "Good to know",
      title: "The right battery for your car.",
      body: [
        "Cars with stop-start need an AGM or EFB battery, made for constant restarts and lots of electrics. Cars without it can take a standard battery. Send your reg and we'll fit the right one. If you'd prefer a particular brand, tell us and we'll quote it.",
        "Why registration matters: many newer cars keep track of their battery's age and charge. When a new one goes in, the car needs to be told, or it can keep charging it like the old one and shorten its life. That's battery registration, and it's included in our stop-start battery price.",
      ],
    },
    scene: {
      title: "Flat battery? Sorted where it's parked.",
      jobs: [
        { ask: "Battery\u2019s flat. Can you come today?", done: "New battery fitted" },
        { ask: "Won\u2019t start this morning. Can you help?", done: "Jump-started and running" },
      ],
    },
    faqs: [
      {
        question: "How much is a new battery?",
        answer: "£219 fitted for most stop-start cars, with the battery, fitting and registration included. Cars without stop-start are from £149. Larger batteries are priced from your reg, and you'll know the full price before we book.",
      },
      {
        question: "What battery do you fit?",
        answer: "The right battery for your car: AGM or EFB for stop-start cars, a standard battery for the rest. If you'd like a particular brand, tell us and we'll quote it.",
      },
      {
        question: "What's free with a battery fitting?",
        answer: "Every fitting comes with a free charging-system check, coolant and antifreeze check, tyre tread and pressure check, lights and wipers check, and a screenwash top-up.",
      },
      {
        question: "What warranty comes with a new battery?",
        answer: "A 3-year warranty.",
      },
      {
        question: "Does my car need battery registration?",
        answer: "Many newer cars need a new battery registered to the car. It's included in our stop-start battery price.",
      },
      {
        question: "Can you come out at night?",
        answer: "Yes. Battery call-outs run day and night. Send your postcode and we'll tell you how soon we can be there.",
      },
      WHEN_TO_PAY,
    ],
    seoTitle: "Mobile Car Battery Replacement, East London & Essex",
    seoDescription: "New car battery fitted at your home or work across East London & Essex: £219 for most cars, battery and fitting included, 3-year warranty. Day and night.",
  },
  {
    slug: "servicing",
    trustLine: ["Done while you work", "Price confirmed before we start", "Service light reset included"],
    name: "Servicing",
    heroImage: "servicing-still",
    cardSummary: "Interim and full servicing and DPF cleaning at your home or work.",
    cardPrice: "From £129",
    cardPriceNote: "All-in: parts, labour and the visit",
    primaryJobId: "minor-service",
    heroTitle: "Your car serviced where it's parked.",
    heroIntro: "An interim or full service, or a DPF clean, at your home or work across East London & Essex, 7am to midnight.",
    heroPrice: "From £129",
    heroPriceNote: "All-in for most cars: parts, labour and the visit. Send your reg and we'll confirm your exact price before we book. We come to you. No surprises.",
    jobsHeading: "Service options and prices",
    jobs: [
      {
        id: "minor-service",
        name: "Interim service",
        price: "£129",
        basis: "£129 for most cars, all-in. Larger cars (more than 5 litres of oil, or 6 or more cylinders) £169. We confirm which from your reg before we book.",
        description: "The in-between service: new oil and filter, plus checks.",
        includes: ["New oil, up to 5 litres, to your car's spec", "Standard oil filter", "Safety check", "Fluid top-ups", "Service light reset"],
      },
      {
        id: "major-service",
        name: "Full service",
        price: "£169",
        basis: "£169 for most cars, all-in. Larger cars (more than 5 litres of oil, or 6 or more cylinders) £219. Spark plugs are quoted separately. We confirm the price from your reg before we book.",
        description: "Everything in an interim service, plus new filters.",
        includes: ["Everything in an interim service", "Engine air filter", "Cabin pollen filter"],
      },
      {
        id: "dpf-service",
        name: "DPF service",
        price: "£120",
        basis: "£120.",
        description: "For a diesel with a DPF warning light or a blocked particulate filter. We clean it and run a forced regeneration where it's parked.",
        includes: [
          "DPF diagnostics",
          "Soot and filter check",
          "Clean and forced regeneration",
          "Sensor checks",
          "Adaptations reset",
          "Road test",
        ],
      },
    ],
    faqs: [
      {
        question: "How much will my service cost?",
        answer: "For most cars, an interim service is £129 and a full service £169, with parts, labour and the visit included. Larger cars (more than 5 litres of oil, or 6 or more cylinders) are £169 and £219. Send your reg and we'll confirm your exact price before we book.",
      },
      {
        question: "What isn't included?",
        answer: "Extra parts like spark plugs, a fuel filter or gearbox oil. If your car needs them, we quote them on WhatsApp before we book, and nothing is added on the day without your OK.",
      },
      {
        question: "Does the service light get reset?",
        answer: "Yes. Resetting the service light is part of every interim and full service.",
      },
      {
        question: "Interim or full: which do I need?",
        answer: "A full service includes everything in an interim service and adds a new engine air filter and cabin pollen filter. Most cars need a full service once a year. If you're not sure, tell us when the car was last serviced in your request.",
      },
      WHERE_IS_IT_DONE,
      WHEN_TO_PAY,
    ],
    signsHeading: "Signs your car is due a service",
    signs: [
      { title: "Service light on", text: "The dashboard reminder that a service is due, or overdue." },
      { title: "A year or 10,000 miles", text: "Since the last one, for most cars. The handbook gives your car's exact interval." },
      { title: "Oil low or dark", text: "The dipstick shows the level low, or the oil thick and black." },
      { title: "Not running as smoothly", text: "Rougher idle, less pull, or using more fuel than it used to." },
      { title: "A long trip coming up", text: "Worth having the car looked over before a long drive." },
    ],
    explainer: {
      eyebrow: "Good to know",
      title: "Why oil changes matter.",
      body: [
        "Oil stops the engine's moving parts from wearing each other down. Over time it breaks down and collects dirt, so it protects less and less. Old oil wears an engine faster, and that can turn into a far bigger repair bill.",
        "A service also means someone looks the car over. Small things, like a low fluid or a worn wiper, get spotted while they're still small.",
      ],
    },
    scene: {
      title: "Service due? Done where it's parked.",
      jobs: [
        { ask: "Service is due. Can you do Thursday?", done: "Service complete" },
        { ask: "Service light's on. This week?", done: "Service done, light reset" },
      ],
    },
    seoTitle: "Mobile Car Servicing & DPF Cleaning, East London & Essex",
    seoDescription: "Interim service £129 and full service £169, all-in for most cars, plus DPF cleaning, at your home or work across East London & Essex.",
  },
  {
    slug: "brakes",
    trustLine: ["Fixed where it's parked", "Safety check after every job", "Price confirmed before we start"],
    name: "Brakes",
    heroImage: "brakes-still",
    cardSummary: "Brake pad replacement at your location.",
    cardPrice: "From £109",
    cardPriceNote: "Front pads, fitted, pads included",
    primaryJobId: "brake-pads",
    heroTitle: "Brake pads replaced at your door.",
    heroIntro: "New brake pads fitted at your home or work across East London & Essex, 7am to midnight.",
    heroPrice: "From £109",
    heroPriceNote: "Front pads for most cars, pads and fitting included. Send your reg and we'll confirm your exact price before we book. We come to you. No surprises.",
    jobsHeading: "Brake work and prices",
    jobs: [
      {
        id: "brake-pads",
        name: "Front brake pads",
        price: "From £109",
        basis: "From £109 for most cars: new front pads, fitting and a road test. Rear pads, discs and performance pads are priced from your reg before we book.",
        description: "New front pads supplied and fitted where the car is parked.",
        includes: ["New front brake pads", "Sliders cleaned and greased", "Discs checked", "Road test"],
      },
    ],
    faqs: [
      {
        question: "How much are new brake pads?",
        answer: "Front pads are from £109 for most cars, with the pads and fitting included. Rear pads, discs and performance pads are priced from your reg. You'll know the exact price before we book.",
      },
      {
        question: "Is it safe to drive with squeaky brakes?",
        answer: "Squeaking often means the pads are getting low, so book soon. If you hear grinding, or the pedal feels soft, drive as little as possible and get them checked straight away.",
      },
      {
        question: "What should I tell you about my brakes?",
        answer: "Add what you've noticed to the notes, such as a noise, a warning light or a change in the pedal. It helps us confirm the right work for your car.",
      },
      WHERE_IS_IT_DONE,
      WHEN_TO_PAY,
    ],
    signsHeading: "Signs your brakes need attention",
    signs: [
      { title: "Squealing", text: "Many pads have a built-in squealer that sounds when they're getting low." },
      { title: "Grinding", text: "Metal on metal: the pads are worn through. Drive as little as possible and get it checked." },
      { title: "Warning light", text: "Some cars have a pad wear sensor that puts a light on the dashboard." },
      { title: "Soft pedal or longer stops", text: "The pedal feels different or the car takes longer to stop. Get it checked straight away." },
      { title: "Pulling to one side", text: "The car pulls left or right when you brake." },
    ],
    explainer: {
      eyebrow: "Good to know",
      title: "Don't leave worn pads.",
      body: [
        "Brake pads are meant to wear. Caught in time, it's a quick pad change. Left too long, the metal backing grinds into the discs, and a pad job becomes a bigger one.",
        "If you've noticed a noise, a warning light or a change in the pedal, add it to your request. We'll confirm the work and the price before we start.",
      ],
    },
    scene: {
      title: "Brakes grinding? Fixed where it's parked.",
      jobs: [
        { ask: "Brakes are grinding. This week?", done: "New brake pads fitted" },
        { ask: "Brakes squeaking. Can you check them?", done: "Brakes checked and sorted" },
      ],
    },
    seoTitle: "Mobile Brake Pad Replacement, East London & Essex",
    seoDescription: "Front brake pads fitted at your home or work across East London & Essex, from £109 with the pads included. Price confirmed before we book.",
  },
  {
    slug: "diagnostics",
    trustLine: ["Explained in plain English", "Nothing fixed without your OK", "Pre-purchase checks at the seller's"],
    name: "Diagnostics",
    cardSummary: "Health checks, warning lights and checks before you buy or MOT.",
    cardPrice: "Checks from £65",
    cardPriceNote: "Fixed prices",
    primaryJobId: "vehicle-diagnostics",
    heroLabel: "Diagnostic checks",
    heroTitle: "Find out what your car is telling you.",
    heroIntro: "Diagnostic checks at your home or work across East London & Essex. We scan the car and explain what we find.",
    heroPrice: "Checks from £65",
    heroPriceNote: "Each check has a fixed price, listed below.",
    jobsHeading: "Checks and prices",
    jobs: [
      {
        id: "vehicle-diagnostics",
        name: "Full vehicle health check",
        price: "£75",
        basis: "£75.",
        description: "A full diagnostic scan and health check. Warning light on, or want to know the car is healthy? We find out and explain what we find.",
      },
      {
        id: "pre-purchase-inspection",
        name: "Pre-purchase inspection",
        price: "£99",
        basis: "£99.",
        description: "Buying a used car? We meet you at the seller's, scan the car for faults and check it over before you hand over any money.",
      },
      {
        id: "pre-mot-check",
        name: "Pre-MOT check",
        price: "£65",
        basis: "£65.",
        description: "A diagnostic check before the MOT, so warning lights and faults are found before the test, not at it.",
      },
    ],
    faqs: [
      {
        question: "My engine management light is on. Can you help?",
        answer: "Yes. We read the fault codes, check the live data and tell you what's likely causing the light before anything is replaced.",
      },
      {
        question: "Can you meet me at a seller's address?",
        answer: "Yes, anywhere in our area. Give the seller's postcode in your request and tell us when you're viewing the car.",
      },
      {
        question: "Is the pre-MOT check an MOT?",
        answer: "No. It's a diagnostic check before your MOT. The MOT itself must be done at an approved test centre.",
      },
      WHEN_TO_PAY,
    ],
    signsHeading: "When a diagnostic check helps",
    signs: [
      { title: "Engine light on", text: "The engine management light comes on, steady or flashing." },
      { title: "Limp mode", text: "Power drops and the car won't rev, to protect the engine." },
      { title: "Another warning light", text: "ABS, airbag, traction control or a similar light on the dashboard." },
      { title: "Running rough", text: "Misfiring, hesitating, or using more fuel than it should." },
      { title: "Buying a used car", text: "Check it for stored faults before you hand over any money." },
    ],
    explainer: {
      eyebrow: "Good to know",
      title: "What a scan does, and doesn't, tell you.",
      body: [
        "A scan reads the fault codes the car's computers have stored. They point to where the problem is, but a code isn't always the cause: a sensor fault can come from a damaged wire, for example.",
        "That's why we check the car as well as the codes, and explain in plain English what we found and what it would take to fix.",
      ],
    },
    scene: {
      title: "Warning light on? Checked where it's parked.",
      jobs: [
        { ask: "Engine light's on. Can you take a look?", done: "Fault found and explained" },
        { ask: "Buying a car Saturday. Can you check it?", done: "Car checked before you buy" },
      ],
    },
    seoTitle: "Mobile Car Diagnostics, East London & Essex",
    seoDescription: "Mobile car diagnostics at your home or work across East London & Essex. Full health check £75, pre-purchase inspection £99, pre-MOT check £65.",
  },
];

export function getCareCategory(slug: string): CareCategory | undefined {
  return careCategories.find((c) => c.slug === slug);
}

// Shown on the home page and on every category page
export const howItWorks: { title: string; text: string }[] = [
  {
    title: "Tell us the job",
    text: "On the site or on WhatsApp. About a minute.",
  },
  {
    title: "We agree it on WhatsApp",
    text: "The price, any deposit and a time that suits you.",
  },
  {
    title: "We come to you",
    text: "Home or work, 7am to midnight. Sorted where it's parked.",
  },
];
