import { remapResults } from "./results";
import { workItems, WorkReview } from "./work";

// The longer story on each remap's own page: what it is, who it suits, how the day goes,
// a real result, and what lands on the customer's phone afterwards. One entry per remap page;
// a page without one keeps the short layout.
export type DayStep = { icon: "scan" | "wrench" | "save" | "battery" | "chip" | "ecu" | "gearbox" | "check"; title: string; text: string };

export type RemapStory = {
  heroImage?: string;                          // public/images/headers/<name>.webp
  heroVisual?: "cluster";                      // an animation in place of the header image
  dayTitle?: string;                           // defaults to "Five steps. No shortcuts."
  steps?: DayStep[];                           // defaults to the Stage 1 day
  lead: string;                                // the one sentence that opens "In plain English"
  plain: string[];
  goodFor: string[];
  notFor: { text: string; href?: string; link?: string }[];
  // A real job for the reveal. Without figures the phone shows the comparison and health report as files.
  // Only a review from that same kind of job goes beside it.
  result?: { car: string; bhp?: [number, number]; nm?: [number, number]; photo?: string; review?: WorkReview };
  goodToKnow: string[];
  revealText?: string;                         // the line under "The proof lands on your phone."
  revealFiles?: { title: string; sub: string }[];   // the files in the phone, when there are no figures
};

const bmw = remapResults.find((r) => r.car === "BMW 530d")!;
const c63 = remapResults.find((r) => r.car === "Mercedes C63 AMG")!;
const review = (name: string) => workItems.find((w): w is WorkReview => w.kind === "review" && w.firstName === name);
const daniel = review("Daniel Okafor");
const sophie = review("Sophie Bennett");

export const remapStories: Record<string, RemapStory> = {
  "stage-1-remap": {
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Lq6HjlsKOKwZWURPVwawRpTUIR/hf_20261201_164832_cee4023c-7431-402e-b5dd-8e950730928f.png", // PREVIEW: Higgsfield-hosted until the file is added
    lead: "Your engine is run by a computer, and from the factory it's set to play safe.",
    plain: [
      "That computer, the ECU, ships with software set to suit every market, fuel and driver. A Stage 1 remap rewrites it with a file made for your engine by Top Gear Tuning, so it uses more of the power and torque it already has.",
      "No parts change. It's done through the diagnostic (OBD) port under the dashboard, with the car parked at your home or work.",
    ],
    goodFor: [
      "Standard cars, petrol or diesel, with no performance parts fitted",
      "Cars whose ECU can be read through the diagnostic port. Your reg tells us",
      "More pull for overtaking, joining motorways and towing",
    ],
    notFor: [
      { text: "A car with a fault or warning light. That needs sorting first, and our health check will show it." },
      { text: "An ECU that can't be read through the port.", link: "That's a bench remap", href: "/performance/stage-1-remap-bench" },
      { text: "A car with an upgraded turbo, intake or exhaust.", link: "That's Stage 2", href: "/performance/stage-2-remap" },
    ],
    result: { car: bmw.car, bhp: bmw.bhp, nm: bmw.nm, photo: "/images/work/bmw-530d.webp", review: daniel },
    goodToKnow: [
      "Tell your insurer. A remap is a modification, and most insurers need to know about it.",
      "Your original software is saved before we start, so the car can always go back to standard.",
      "Every remap has our lifetime software warranty. Terms and conditions apply.",
    ],
  },

  "stage-1-remap-bench": {
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Lq6HjlsKOKwZWURPVwawRpTUIR/hf_20261201_165552_0bd3723d-526b-463d-a3a8-cb8e4906c3db.png", // PREVIEW: Higgsfield-hosted until the file is added
    dayTitle: "Six steps. No shortcuts.",
    lead: "Some ECUs won't open up through the port. So we take them out and work on them directly.",
    plain: [
      "Many newer cars lock their ECU against changes through the diagnostic port. A bench remap gets around that: the ECU is taken out of the car, connected to our tools on the bench, and the Top Gear Tuning file is written to it directly.",
      "It's the same result as a Stage 1 remap, just a longer, more careful job. It's still done at your home or work, and the ECU goes back in once it's written and checked.",
    ],
    goodFor: [
      "Cars whose ECU is locked to the diagnostic port. Your reg tells us",
      "Standard cars, petrol or diesel, with no performance parts fitted",
      "Anyone who was told their car \u201ccan't be remapped\u201d through the port",
    ],
    notFor: [
      { text: "An ECU that can be done through the port. It's quicker and cheaper as", link: "a Stage 1 remap (OBD)", href: "/performance/stage-1-remap" },
      { text: "A car with a fault or warning light. That needs sorting first, and our health check will show it." },
      { text: "A car with an upgraded turbo, intake or exhaust.", link: "That's Stage 2", href: "/performance/stage-2-remap" },
    ],
    steps: [
      { icon: "scan", title: "Health check", text: "We scan the car on our diagnostic tool first. If anything's wrong, you hear it before anything changes." },
      { icon: "wrench", title: "Hardware check", text: "A look over the engine and the parts a remap leans on." },
      { icon: "ecu", title: "ECU out", text: "The ECU is carefully removed and connected to our tools on the bench." },
      { icon: "save", title: "Your original file, saved", text: "Its software is read and backed up, so it can always go back to standard." },
      { icon: "chip", title: "The remap", text: "Your Top Gear Tuning file is written on a steady bench power supply." },
      { icon: "check", title: "Back in and checked", text: "The ECU goes back in, and the car is checked over before we hand it back." },
    ],
    result: { car: c63.car, bhp: c63.bhp, nm: c63.nm, photo: "/images/work/mercedes-c63.webp", review: sophie },
    goodToKnow: [
      "It takes longer than a remap through the port, as the ECU has to come out and go back in. We'll give you a time when we agree the job.",
      "Tell your insurer. A remap is a modification, and most insurers need to know about it.",
      "Your original software is saved before we start, so the car can always go back to standard.",
      "Every remap has our lifetime software warranty. Terms and conditions apply.",
    ],
  },

  "stage-2-remap": {
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Lq6HjlsKOKwZWURPVwawRpTUIR/hf_20261201_170432_6ca955f5-943c-4ea0-aca4-3a110b3cf82b.png", // PREVIEW: Higgsfield-hosted until the file is added
    lead: "Stage 1 gets the most from the parts you have. Stage 2 is for when you've upgraded the parts.",
    plain: [
      "Once a car has hardware upgrades, such as an uprated intercooler, intake, downpipe or exhaust, the standard software can't make use of them. A Stage 2 file is written for your car with those parts in mind.",
      "Stage 2 needs the ECU unlocked on the bench first, and that's included in the price. If your car is standard, Stage 1 is the right job, and better value.",
    ],
    goodFor: [
      "Cars that already have supporting hardware upgrades fitted",
      "Owners who know what's been changed on the car, so the file can match it",
      "Cars that are healthy and well maintained",
    ],
    notFor: [
      { text: "A standard car with no upgrades.", link: "Stage 1 is the right job", href: "/performance/stage-1-remap" },
      { text: "A car with a fault or warning light. That needs sorting first, and our health check will show it." },
      { text: "Anyone not sure what's been fitted. Tell us, and we'll check before quoting." },
    ],
    result: { car: "your car" },
    goodToKnow: [
      "Tell us every upgrade fitted when you get in touch. The file is written for your exact hardware.",
      "Tell your insurer. A remap and hardware upgrades are modifications, and insurers need to know.",
      "Your original software is saved before we start, so the car can always go back to standard.",
      "Every remap has our lifetime software warranty. Terms and conditions apply.",
    ],
  },

  "dsg-gearbox-remap": {
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Lq6HjlsKOKwZWURPVwawRpTUIR/hf_20261201_170856_e1ed4e06-c1a4-4bd1-a5da-5d89fb727372.png", // PREVIEW: Higgsfield-hosted until the file is added
    lead: "Tune the engine and the gearbox is still working to the old numbers. A gearbox remap brings it up to match.",
    plain: [
      "Automatic and DSG gearboxes have their own computer, the TCU. It decides when to change gear, how fast, and how much torque it will take. After an engine remap, those limits can hold the car back.",
      "A gearbox remap recalibrates the TCU: quicker, firmer shifts, and torque limits raised to match your engine. It's done through the diagnostic port, with the car where it's parked.",
    ],
    goodFor: [
      "DSG and automatic cars that have had, or are having, an engine remap",
      "Gearboxes that feel slow or hesitant to change",
      "Cars we can remap the gearbox on. Your reg tells us",
    ],
    notFor: [
      { text: "Manual gearboxes. There's no gearbox computer to remap." },
      { text: "A gearbox with a fault or warning light. That needs sorting first, and our health check will show it." },
      { text: "Doing the engine too? It's cheaper together as", link: "the ECU + TCU bundle", href: "/offers#ecu-tcu-stage-1-bundle" },
    ],
    steps: [
      { icon: "scan", title: "Health check", text: "We scan the car, gearbox included, on our diagnostic tool before anything changes." },
      { icon: "wrench", title: "Hardware check", text: "A look over the car and anything the gearbox relies on." },
      { icon: "save", title: "Gearbox file, saved", text: "The TCU's original software is read and backed up, so it can always go back." },
      { icon: "battery", title: "Power kept steady", text: "A battery support unit holds the voltage steady while the file is written." },
      { icon: "gearbox", title: "The gearbox remap", text: "Shift speed, shift points and torque limits are recalibrated and checked." },
    ],
    result: { car: "your car" },
    goodToKnow: [
      "Best done with, or after, an engine remap. On its own, the engine's limits stay the same.",
      "Tell your insurer. A remap is a modification, and most insurers need to know about it.",
      "Your gearbox's original software is saved, so it can always go back to standard.",
      "Covered by our lifetime software warranty. Terms and conditions apply.",
    ],
  },

  "remap-add-ons": {
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Lq6HjlsKOKwZWURPVwawRpTUIR/hf_20261201_171454_d328905f-3fb0-4807-957d-48e1958b556b.png",
    dayTitle: "Added while we're there.",
    lead: "The extras that make a remap feel like yours. £50 each, added on the same visit.",
    plain: [
      "Add-ons are written into your remap file, so there's no second visit and nothing bolted on. Pick any: pops and bangs (a burble on the overrun), speed limiter removal, or launch control.",
      "Not every car can take every add-on. Send your reg and we'll tell you which ones yours can have before you book.",
    ],
    goodFor: [
      "Anyone booking a remap who wants it to sound or launch differently",
      "Cars with an existing Revved remap. Ask us about adding one",
      "Picking exactly what you want: each add-on is £50",
    ],
    notFor: [
      { text: "A car with no remap. Add-ons are added to a remap, not done on their own." },
      { text: "Pops and bangs if you'd rather keep things quiet for the neighbours." },
      { text: "Removing the limiter doesn't change the law. Speed limits still apply on the road." },
    ],
    steps: [
      { icon: "scan", title: "Health check", text: "The same check as every remap, before anything changes." },
      { icon: "save", title: "Your original file, saved", text: "Backed up first, so it can always go back to standard." },
      { icon: "chip", title: "Written into your file", text: "Your add-ons go into the remap file, so it's one job, one visit." },
    ],
    result: { car: "your car" },
    goodToKnow: [
      "£50 for each add-on, on top of the remap.",
      "Tell your insurer about your remap and any add-ons.",
      "Your original software is saved, so it can always go back to standard.",
    ],
  },

  "emissions-add-ons": {
    dayTitle: "Added while we're there.",
    lead: "Added to a remap, for cars that are used off the road.",
    plain: [
      "These are changes written into your remap file that switch off emissions systems: AdBlue, EGR, swirl flaps or the DPF. Each is £50, added on the same visit as your remap.",
      "They're for off-road and competition use only. A car with emissions equipment removed or switched off isn't legal to use on public roads, and it will fail its MOT. We'll ask you to sign a form confirming off-road use before we start.",
    ],
    goodFor: [
      "Track, competition and off-road vehicles",
      "Cars already booked in for a remap",
      "Owners happy to sign our off-road use form",
    ],
    notFor: [
      { text: "A car you drive on public roads. Removing emissions equipment makes it illegal on the road and an MOT failure." },
      { text: "A car with no remap. These are added to one.", link: "See Stage 1", href: "/performance/stage-1-remap" },
      { text: "An emissions fault you want fixed rather than switched off.", link: "That's a diagnostic check", href: "/diagnostics" },
    ],
    steps: [
      { icon: "scan", title: "Health check", text: "The same check as every remap, before anything changes." },
      { icon: "save", title: "Your original file, saved", text: "Backed up first, so it can always go back to standard." },
      { icon: "chip", title: "Written into your file", text: "The add-ons go into your remap file, so it's one job, one visit." },
    ],
    revealText: "A report of what was changed, and the car's health report, sent to you on WhatsApp.",
    revealFiles: [{ title: "Job report", sub: "What was changed" }, { title: "Health report", sub: "Before and after" }],
    goodToKnow: [
      "£50 for each add-on, on top of the remap.",
      "For off-road and competition use only. You'll sign a form confirming this before we start.",
      "It affects road legality, insurance and warranty. Check before you go ahead.",
      "Your original software is saved, so the car can go back to standard.",
    ],
  },

  "software-solutions": {
    heroVisual: "cluster",
    lead: "Not every software job is a remap. Sometimes the car needs coding, an update, or someone to find what's wrong.",
    plain: [
      "Software solutions is ECU work on its own, with no remap: coding new or replaced parts to the car, updating ECU software, and tracking down faults that keep coming back.",
      "It also covers EGR, DPF, AdBlue and swirl flap solutions, for off-road and competition use only.",
    ],
    goodFor: [
      "Parts that need coding to the car after being replaced",
      "Faults that keep coming back after being cleared",
      "ECU software that needs updating",
    ],
    notFor: [
      { text: "More power.", link: "That's a Stage 1 remap", href: "/performance/stage-1-remap" },
      { text: "A warning light you just want read and explained.", link: "That's a diagnostic check", href: "/diagnostics" },
      { text: "Emissions solutions on a road car. They're for off-road and competition use only." },
    ],
    steps: [
      { icon: "scan", title: "Health check", text: "We scan the car on our diagnostic tool, so we know exactly where we're starting." },
      { icon: "wrench", title: "Finding the cause", text: "For faults, we look past the code to what's actually behind it." },
      { icon: "save", title: "Your original file, saved", text: "The software is backed up before anything changes." },
      { icon: "battery", title: "Power kept steady", text: "A battery support unit holds the voltage steady while we work." },
      { icon: "chip", title: "The software work", text: "Coding, updates or fixes written, then checked." },
    ],
    revealText: "A report of what we found and what we did, sent to you on WhatsApp.",
    revealFiles: [{ title: "Job report", sub: "What we found and did" }, { title: "Health report", sub: "Before and after" }],
    goodToKnow: [
      "£149, with the exact work agreed with you before we start.",
      "Your original software is saved first, so it can always go back.",
      "EGR, DPF, AdBlue and swirl flap solutions are for off-road and competition use only.",
    ],
  },
};
