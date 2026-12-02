import { Service } from "../types";
import { warranty, remapFaqs } from "./warranty";

// Answers the exact question people search ("stage 1 remap price"), in words AI answers can quote.
export const stage1PriceFaq = {
  question: "How much is a Stage 1 remap?",
  answer: "A Stage 1 remap costs from £250 through the diagnostic port (OBD), or £350 when the ECU needs bench work, at your home or work across East London & Essex. Add a gearbox remap in the same visit for £329 in total. We confirm the exact price for your car from your reg before we book.",
};

export const services: Service[] = [
  {
    slug: "stage-1-remap",
    name: "Stage 1 Remap (OBD)",
    category: "ecu-remapping",
    status: "active",
    indexable: true,
    price: { amount: 250, from: true },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "More power and sharper response, tuned through your car's diagnostic (OBD) port. No parts removed.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Health check before & after",
      "Custom Top Gear Tuning file",
      warranty.includedItem,
      "ECU-protected power supply",
      "Before/after comparison"
    ],
    warranty: true,
    faqs: [stage1PriceFaq, ...remapFaqs],
    seoTitle: "Stage 1 Remap from £250, Mobile, East London & Essex",
    seoDescription: "Mobile Stage 1 ECU remap at your home or work in Romford, East London & Essex. Top Gear Tuning file, health check before and after, lifetime software warranty.",
    whatsappMessage: null
  },
  {
    slug: "stage-1-remap-bench",
    name: "Stage 1 Remap (Bench)",
    category: "ecu-remapping",
    status: "active",
    indexable: true,
    price: { amount: 350, from: true },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "For ECUs that can't be tuned through the OBD port. We take the ECU out and program it directly on the bench.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Health check before & after",
      "Custom Top Gear Tuning file",
      warranty.includedItem,
      "ECU removed, read and written on the bench",
      "Before/after comparison"
    ],
    warranty: true,
    faqs: [stage1PriceFaq, ...remapFaqs],
    seoTitle: "Stage 1 Bench ECU Remap, East London & Essex",
    seoDescription: "Bench ECU remapping for cars that can't be tuned through the OBD port. Mobile across East London & Essex, with a custom file and lifetime software warranty.",
    whatsappMessage: null
  },
  {
    slug: "stage-2-remap",
    name: "Stage 2 Remap",
    category: "ecu-remapping",
    status: "active",
    indexable: true,
    price: { amount: 400, from: true },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "For cars with supporting hardware upgrades. Stage 2 needs the ECU unlocked on the bench first, and that's included.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Health check before & after",
      "Custom Top Gear Tuning file for your hardware",
      warranty.includedItem,
      "ECU bench unlock",
      "Before/after comparison"
    ],
    warranty: true,
    faqs: remapFaqs,
    seoTitle: "Mobile Stage 2 Remap, East London & Essex",
    seoDescription: "Stage 2 remaps for cars with supporting hardware upgrades, ECU bench unlock included. Mobile across East London & Essex with a lifetime software warranty.",
    whatsappMessage: null
  },
  {
    slug: "dsg-gearbox-remap",
    name: "DSG / Gearbox Remap",
    category: "ecu-remapping",
    status: "active",
    indexable: true,
    price: { amount: 150, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "Faster, firmer shifts and gearbox torque limits raised to match your engine remap.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Health check before & after",
      "TCU calibration: shift speed, shift points and torque limits",
      warranty.includedItem,
      "ECU-protected power supply",
      "Gearbox (TCU) read and original file backed up"
    ],
    warranty: true,
    faqs: remapFaqs,
    seoTitle: "Mobile DSG & Gearbox Remap, East London & Essex",
    seoDescription: "Faster, firmer shifts and gearbox torque limits raised to match your engine remap. Mobile DSG / TCU tuning across East London & Essex.",
    whatsappMessage: null
  },
  {
    slug: "remap-add-ons",
    name: "Remap Add-Ons",
    category: "ecu-remapping",
    status: "active",
    indexable: true,
    price: { amount: 50, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "Extras added to any remap: pops and bangs, speed limiter removal or launch control. £50 each.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Pops & bangs / burble tune",
      "Speed limiter removal",
      "Launch control"
    ],
    warranty: true,
    faqs: [],
    seoTitle: "Pops & Bangs, Launch Control & Limiter Removal, Essex",
    seoDescription: "ECU remap add-ons: pops & bangs, launch control and speed limiter removal. Mobile across East London & Essex, covered by our lifetime software warranty.",
    whatsappMessage: null
  },
  {
    slug: "emissions-add-ons",
    name: "Emissions Add-Ons (Off-Road Use)",
    category: "ecu-remapping",
    status: "active",
    indexable: false,
    price: { amount: 50, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "AdBlue, EGR, swirl flap or DPF delete, added to a remap. For off-road use. £50 each.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "AdBlue delete",
      "EGR delete",
      "Swirl flap delete",
      "DPF delete"
    ],
    emissionsRelated: true,
    faqs: [],
    seoTitle: null,
    seoDescription: null,
    whatsappMessage: "Hi Revved, I'd like to enquire about emissions add-ons for my car."
  },
  {
    // On its own, without a remap. Price from the WhatsApp catalogue, 22 Nov.
    // To check with Rayyan: how its EGR, DPF, AdBlue and swirl flap solutions differ from the £50 emissions add-ons.
    slug: "software-solutions",
    name: "Software Solutions",
    category: "ecu-remapping",
    status: "active",
    indexable: false,
    price: { amount: 149, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "ECU software work on its own: coding, ECU updates and fault investigation. EGR, DPF, AdBlue and swirl flap solutions for off-road and competition use only.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: [
      "Diagnostics",
      "Coding",
      "ECU updates",
      "Fault investigation"
    ],
    emissionsRelated: true,
    faqs: [],
    seoTitle: null,
    seoDescription: null,
    whatsappMessage: null
  },
  {
    slug: "vehicle-diagnostics",
    name: "Full Vehicle Health Check",
    category: "diagnostics",
    status: "active",
    indexable: true,
    price: { amount: 75, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "A full diagnostic scan and health check of your car at your home or work. Warning light on, or want to know the car is healthy? We find out and explain what we find.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: null,
    faqs: [
      { question: "What does the health check include?", answer: "A diagnostic scan of your car's control modules for stored and live fault codes, plus a check of live engine data. We talk you through what we find and what it means, in plain English." },
      { question: "My engine management light is on. Can you help?", answer: "Yes. We read the fault codes, check the live data and tell you what's likely causing the light before anything is replaced." },
      { question: "Do I need to bring the car anywhere?", answer: "No. We come to your home or workplace across Romford, East London and Essex." },
      { question: "Is the health check included with a remap?", answer: "Yes. Every remap includes a health check before and after, so you don't need to book one separately." }
    ],
    seoTitle: "Mobile Car Diagnostics, East London & Essex",
    seoDescription: "Mobile car diagnostics and health check at your home or work in Romford, East London & Essex. Warning light on? We scan, explain and advise. \u00a375.",
    whatsappMessage: "Hi Revved, I'd like a diagnostic health check. My registration is ______."
  },
  {
    slug: "pre-purchase-inspection",
    name: "Pre-Purchase Inspection",
    category: "diagnostics",
    status: "active",
    indexable: true,
    price: { amount: 99, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "Buying a used car? We meet you at the seller's, scan the car for faults and check it over before you hand over any money.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: null,
    faqs: [
      { question: "Can you meet me at the seller's address?", answer: "Yes, anywhere in our area across Romford, East London and Essex. Tell us the seller's postcode and when you're viewing." },
      { question: "What do you check?", answer: "A diagnostic scan for stored and hidden fault codes, plus a check of the car's condition and live data. We tell you what we found before you decide." },
      { question: "Can you check a car from a dealer as well as a private seller?", answer: "Yes. Let the seller know we're coming so they're happy for the car to be scanned." },
      { question: "How quickly can you come out?", answer: "Message us the car's registration and the viewing time on WhatsApp and we'll confirm availability." }
    ],
    seoTitle: "Pre-Purchase Car Inspection, East London & Essex",
    seoDescription: "Pre-purchase car inspection at the seller's, across Romford, East London & Essex. Fault scan and check-over before you buy. \u00a399.",
    whatsappMessage: "Hi Revved, I'd like a pre-purchase inspection. The car's registration is ______."
  },
  {
    slug: "pre-mot-check",
    name: "Pre-MOT Diagnostic Check",
    category: "diagnostics",
    status: "active",
    indexable: true,
    price: { amount: 65, from: false },
    launchPrice: null,
    priceOptions: undefined,
    shortDescription: "A diagnostic check before the MOT, at your home or work, so warning lights and faults are found before the test, not at it.",
    plainEnglish: null,
    technicalDetail: null,
    includedItems: null,
    faqs: [
      { question: "Why have a check before the MOT?", answer: "Warning lights and some faults are MOT fails. Finding them before the test gives you time to sort them out." },
      { question: "Is this an MOT?", answer: "No. It's a diagnostic check before your MOT. The MOT itself must be done at an approved test centre." },
      { question: "Do you come to me?", answer: "Yes. We come to your home or workplace across Romford, East London and Essex." }
    ],
    seoTitle: "Pre-MOT Check, East London & Essex",
    seoDescription: "Mobile pre-MOT diagnostic check at your home or work in Romford, East London & Essex. Find faults and warning lights before the test. \u00a365.",
    whatsappMessage: "Hi Revved, I'd like a pre-MOT check. My registration is ______."
  }
];
