import { remapResults } from "./results";
import { workItems, WorkReview } from "./work";

// The longer story on each remap's own page: what it is, who it suits, how the day goes,
// a real result, and what lands on the customer's phone afterwards. One entry per remap page;
// a page without one keeps the short layout.
export type RemapStory = {
  heroImage?: string;                          // public/images/headers/<name>.webp
  lead: string;                                // the one sentence that opens "In plain English"
  plain: string[];
  goodFor: string[];
  notFor: { text: string; href?: string; link?: string }[];
  result?: { car: string; bhp: [number, number]; nm: [number, number]; photo: string; review?: WorkReview };
  goodToKnow: string[];
};

const bmw = remapResults.find((r) => r.car === "BMW 530d")!;
const daniel = workItems.find((w): w is WorkReview => w.kind === "review" && w.firstName === "Daniel Okafor");

export const remapStories: Record<string, RemapStory> = {
  "stage-1-remap": {
    heroImage: "stage-1-remap",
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
};
