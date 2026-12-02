// Recent work: real job photos and customer reviews, shown as one strip that keeps sliding.
// Reviews: the customer's own words and first name only. No review platform is named.
//
// Until the real material arrives, preview builds show SAMPLE items (stock photos and
// placeholder reviews, marked "Sample"), so the strip can be judged. The live site never
// shows samples: with no real items the section is left off.

export type WorkPhoto = { kind: "photo"; src: string; alt: string; job: string; detail: string };
export type WorkReview = { kind: "review"; quote: string; firstName: string; job: string };
export type WorkItem = WorkPhoto | WorkReview;

// Real items go here, newest first, mixing photos and reviews in the order they should appear.
// Real customers' words, with their names (confirmed 1 Dec 2026).
export const workItems: WorkItem[] = [
  { kind: "photo", src: "/images/work/bmw-530d.webp", alt: "Remapping a BMW 5 Series at night, laptop and tuning tool on the driver's seat", job: "Stage 1 remap", detail: "BMW 530d · 255 → 310 bhp" },
  { kind: "review", quote: "Came round after work and remapped the BMW at home. Everything explained clearly and it feels much more responsive.", firstName: "Daniel Okafor", job: "BMW remap" },
  { kind: "photo", src: "/images/work/brake-service.webp", alt: "Brake disc and caliper being worked on, the car on stands on a block-paved driveway", job: "Brake service", detail: "On the driveway" },
  { kind: "review", quote: "Brakes changed on the driveway while I worked from home. Sent photos afterwards too. Didn\u2019t have to take time off or arrange a lift.", firstName: "James Whitmore", job: "Brake service" },
  { kind: "photo", src: "/images/work/peugeot-van.webp", alt: "A Peugeot van being remapped outside a house at night", job: "Stage 1 remap", detail: "Peugeot van · 75 → 115 bhp" },
  { kind: "review", quote: "Worked around my last job so I didn\u2019t lose a day\u2019s work. Van was ready for the morning. No hassle.", firstName: "Ravi Patel", job: "Van remap" },
  { kind: "review", quote: "Serviced at home while I got on with my day. Photos and a breakdown sent afterwards. Really easy from start to finish.", firstName: "Aisha Khan", job: "Mercedes car care" },
  { kind: "photo", src: "/images/work/mercedes-c63.webp", alt: "A Mercedes C63 AMG parked on a street at night", job: "Stage 1 remap", detail: "Mercedes C63 AMG · 450 → 510 bhp" },
  { kind: "review", quote: "Mine needed the ECU taken out. They explained why and handled everything at home. Kept me updated throughout.", firstName: "Sophie Bennett", job: "Bench remap" },
];

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1125&q=80`;

export const sampleWorkItems: WorkItem[] = [
  { kind: "photo", src: u("photo-1597766321604-9de3ff9e93e2"), alt: "Jump leads over an engine bay", job: "Battery fitted", detail: "Romford" },
  { kind: "review", quote: "Sample review: the customer's own words about the job go here, kept short.", firstName: "First name", job: "Battery" },
  { kind: "photo", src: u("photo-1642075223291-f9ec545889fa"), alt: "Old oil draining from a filter", job: "Major service", detail: "Ilford" },
  { kind: "photo", src: u("photo-1760317890314-e964ffd7e6a6"), alt: "A brake disc and caliper", job: "Front pads", detail: "Barking" },
  { kind: "review", quote: "Sample review: a second customer, a different job, a different town.", firstName: "First name", job: "Stage 1 remap" },
  { kind: "photo", src: "/images/hero-r8.webp", alt: "An Audi R8 on a road at sunset", job: "Stage 1 remap", detail: "Chigwell" },
  { kind: "photo", src: u("photo-1659576048262-940d9c1c84fe"), alt: "A laptop reading a car's fault codes", job: "Diagnostics", detail: "Stratford" },
  { kind: "review", quote: "Sample review: a third one, so the strip has a few to cycle through.", firstName: "First name", job: "Pre-purchase inspection" },
];
