// Guides (brief section 8, 24 Nov). Each answers something people search when they are about
// to book, and ends with the matching service and a booking button.
// Written in the brief's order. Drafts for Muzamil to edit; facts kept general and checkable,
// nothing Rayyan hasn't confirmed, no made-up figures.

export type GuideSection = {
  heading: string;
  paragraphs?: string[];   // before the list
  list?: string[];
  after?: string[];        // after the list
};

export type Guide = {
  slug: string;
  title: string;
  description: string;          // meta description and the line on the guides list
  category: "Car care" | "Performance";
  published: string;            // yyyy-mm-dd
  readMinutes: number;
  intro: string;
  sections: GuideSection[];
  // The matching service at the end of the guide
  service: { choiceId: string; name: string; price: string; href: string; pitch: string };
};


export const guides: Guide[] = [
  {
    slug: "dpf-warning-light",
    title: "DPF warning light: what it means and what to do",
    description: "Why the DPF light comes on in a diesel, what to try first, when to stop driving and get it checked, and how a DPF clean works.",
    category: "Car care",
    published: "2026-11-24",
    readMinutes: 4,
    intro:
      "If you drive a diesel, the DPF light is one of the most common warnings you'll see. It doesn't mean the engine is about to fail, but it does mean the exhaust filter needs attention. Here's what it means and what to do.",
    sections: [
      {
        heading: "What is a DPF?",
        paragraphs: [
          "A diesel particulate filter (DPF) sits in the exhaust of most modern diesel cars and vans. It traps the soot the engine produces so it doesn't come out of the tailpipe.",
          "The filter can only hold so much. To empty it, the car burns the soot off at high temperature. This is called regeneration, and it normally happens on its own during a longer drive at steady speed.",
        ],
      },
      {
        heading: "Why the light comes on",
        paragraphs: [
          "The light means the filter is filling up faster than the car can clear it. The most common reasons are:",
        ],
        list: [
          "Lots of short journeys, so the exhaust never gets hot enough to regenerate",
          "Mostly slow, stop-start town driving",
          "A regeneration that keeps getting interrupted when the engine is switched off",
          "A faulty sensor, or another engine fault that stops regeneration from starting",
        ],
      },
      {
        heading: "What to try first",
        paragraphs: [
          "Check your handbook, because the advice varies by car. Many manufacturers suggest a steady drive at higher speed, for example on a dual carriageway, for around 10 to 15 minutes, so the car can run a regeneration.",
          "If the light goes out afterwards, the filter has cleared. If it comes back often, your driving pattern may not be giving the filter a chance to clean itself, or there may be an underlying fault worth checking.",
        ],
      },
      {
        heading: "When to stop and get it checked",
        list: [
          "The light stays on after a long, steady drive",
          "Other warning lights come on with it, such as the engine management light",
          "The car loses power or goes into limp mode",
          "The light keeps coming back within days",
        ],
        after: [
          "Carrying on driving with a blocked filter can make the problem worse and more expensive to put right. Getting it checked early is usually the cheaper option.",
        ],
      },
      {
        heading: "How a DPF clean works",
        paragraphs: [
          "A DPF service starts with diagnostics, to find out why the filter blocked and whether a sensor or another fault is to blame. Then the filter is cleaned and a forced regeneration is run with diagnostic equipment, sensors are checked, the adaptations are reset and the car is road tested.",
          "We do all of this where the car is parked, at your home or workplace.",
        ],
      },
    ],
    service: {
      choiceId: "dpf-service",
      name: "DPF service",
      price: "£120",
      href: "/servicing#dpf-service",
      pitch: "Diagnostics, clean and forced regeneration, sensor checks and a road test, at your door.",
    },
  },
  {
    slug: "car-wont-start",
    title: "Car won't start: battery, starter or alternator?",
    description: "How to tell whether a car that won't start has a flat battery, a starter motor fault or an alternator problem, and what to do next.",
    category: "Car care",
    published: "2026-11-24",
    readMinutes: 4,
    intro:
      "A car that won't start is almost always one of three things: the battery, the starter motor or the alternator. The signs are different for each, so a few quick checks can tell you a lot before anyone picks up a spanner.",
    sections: [
      {
        heading: "Signs it's the battery",
        list: [
          "The engine turns over slowly, or not at all, when you start it",
          "You hear rapid clicking when you turn the key or press start",
          "The dashboard and interior lights are dim or flicker",
          "It happened on a cold morning, or after the car sat unused for a while",
          "The battery is several years old",
        ],
        after: [
          "If a jump-start gets the car going and it then starts normally for the rest of the day, the battery is the most likely cause.",
        ],
      },
      {
        heading: "Signs it's the starter motor",
        list: [
          "The lights and dashboard come on normally, but the engine doesn't turn",
          "You hear a single click, or nothing at all, when you try to start",
          "There's a grinding or whirring noise when you start the car",
        ],
        after: [
          "A jump-start usually won't help here, because the battery has the power. The problem is getting that power to turn the engine.",
        ],
      },
      {
        heading: "Signs it's the alternator",
        paragraphs: [
          "The alternator charges the battery while you drive. When it fails, the battery slowly runs flat even though it might be fine itself.",
        ],
        list: [
          "The car starts after a jump but goes flat again within a day or two",
          "The battery warning light comes on while you're driving",
          "Lights dim, or electrics act up, while the engine is running",
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "If you're stuck, a jump-start is the quickest way to find out whether the battery is the problem. If the car keeps going flat, or doesn't respond to a jump at all, the starting and charging system needs testing so you don't replace a battery you didn't need to.",
          "We test the battery, the charging system and the starter where the car is parked, then tell you what's wrong before anything is replaced.",
        ],
      },
    ],
    service: {
      choiceId: "starting-system-diagnosis",
      name: "Starting-system diagnosis",
      price: "£40",
      href: "/batteries#starting-system-diagnosis",
      pitch: "We find out whether it's the battery, the starter or the alternator, at your door. Need a jump now? Battery call-outs run 24/7.",
    },
  },
  {
    slug: "is-ecu-remapping-safe",
    title: "Is ECU remapping safe for my engine?",
    description: "What decides whether a remap is safe, what the real risks are, and how a careful Stage 1 remap is done.",
    category: "Performance",
    published: "2026-11-24",
    readMinutes: 5,
    intro:
      "It's the first question most people ask about remapping, and it's the right one. The honest answer: a careful remap on a healthy engine is safe, and a careless one on a car with existing problems isn't. Here's what makes the difference.",
    sections: [
      {
        heading: "What a remap changes",
        paragraphs: [
          "Your engine is run by software in its ECU (engine control unit). It decides things like fuel, boost and timing. A remap changes those settings to give more power and torque and sharper response.",
          "Manufacturers often set engines conservatively, so the same engine can be sold in different markets and power levels. A careful Stage 1 remap works within the margins the existing hardware already has. No parts are changed.",
        ],
      },
      {
        heading: "What decides whether it's safe",
        list: [
          "The health of the engine before it's touched. A remap won't fix an existing fault, and can make one worse",
          "The quality of the file. A file written for your engine is very different from a generic one",
          "Staying within what the parts can handle, including the clutch, the gearbox and the turbo",
          "How the car is looked after afterwards: regular servicing and good fuel",
        ],
      },
      {
        heading: "The real risks",
        paragraphs: [
          "More power means more load. Parts can wear faster if the car is driven hard, and on some cars, especially high-torque diesels, an older clutch may start to slip.",
          "Automatic and DSG gearboxes have their own torque limits. That's why a gearbox remap is often done alongside the engine, so the two are matched.",
          "A remap may also affect a manufacturer's warranty, and it must be declared to your insurer. Check both before you go ahead.",
        ],
      },
      {
        heading: "How we do it",
        list: [
          "A health check before we touch the ECU, so we never tune a car with an existing fault",
          "A custom file from Top Gear Tuning, written for your engine",
          "Your original software saved first, so the car can go back to standard",
          "A protected power supply to the ECU while it's being programmed",
          "A second health check when we finish",
          "A lifetime software warranty on every remap (terms and conditions apply)",
        ],
      },
    ],
    service: {
      choiceId: "stage-1-remap",
      name: "Stage 1 remap",
      price: "From £250",
      href: "/performance/stage-1-remap",
      pitch: "Health check before and after, a custom Top Gear Tuning file and a lifetime software warranty, at your door.",
    },
  },
  {
    slug: "stage-1-vs-stage-2-remap",
    title: "Stage 1 vs Stage 2 remap: what's the difference?",
    description: "What a Stage 1 remap changes, what Stage 2 needs on top, what each costs, and how to tell which one suits your car.",
    category: "Performance",
    published: "2026-12-28",
    readMinutes: 5,
    intro: "The short version: Stage 1 is software only, on a standard car. Stage 2 is software written for a car that already has upgraded parts. Most people asking about a remap want Stage 1.",
    sections: [
      {
        heading: "What a Stage 1 remap is",
        paragraphs: [
          "A Stage 1 remap changes the settings in your engine's computer, the ECU. It adjusts things like fuel, boost and timing to give more power and torque. Nothing on the car is swapped or removed.",
          "Turbocharged engines respond best, petrol or diesel, because the software can control boost. An engine without a turbo gains much less, so it's worth asking whether it's worth it for your car.",
        ],
      },
      {
        heading: "What Stage 2 adds",
        paragraphs: ["Stage 2 asks more of the engine than the standard parts are comfortable with, so the parts come first and the software follows. Depending on the car, that usually means some of these:"],
        list: ["A larger or freer-flowing intake", "An upgraded intercooler, to keep the air going into the engine cool", "A performance exhaust or downpipe", "A stronger clutch or a gearbox remap on some cars"],
        after: ["Changing parts of the exhaust can affect whether a car is legal on the road and whether it passes its MOT. Check before you buy parts, not after."],
      },
      {
        heading: "What about Stage 3?",
        paragraphs: ["Stage 3 normally means a bigger turbo and stronger internal parts. It's a build, not an afternoon on the driveway. There's no official definition of any stage, so always ask what a tuner includes."],
      },
      {
        heading: "What each one costs with us",
        list: ["Stage 1 through the diagnostic port: from £250", "Stage 1 when the ECU has to come out for bench work: from £350", "Stage 1 engine and gearbox together: £329", "Stage 2: from £400, with the ECU bench unlock included"],
        after: ["We confirm the exact price from your reg before you book."],
      },
      {
        heading: "Before you do either",
        list: ["Have the car checked for faults. A remap won't fix a problem, and can make one worse", "Tell your insurer. A remap is a modification and has to be declared", "Check your manufacturer's warranty, because a remap may affect it", "Be up to date with servicing"],
      },
    ],
    service: { choiceId: "stage-1-remap", name: "Stage 1 remap", price: "From £250", href: "/performance/stage-1-remap", pitch: "Health check before and after, a custom Top Gear Tuning file and a lifetime software warranty, at your door." },
  },
  {
    slug: "engine-management-light",
    title: "Engine management light on? What the EML means",
    description: "What the engine management light means, when you can keep driving, when to stop, and why clearing the code isn't a repair.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 4,
    intro: "The engine management light, or EML, means the car's computer has spotted something outside its normal range. It could be a tired sensor or something serious. How the light behaves tells you how quickly to act.",
    sections: [
      {
        heading: "Steady or flashing?",
        list: ["Steady, and the car drives normally: get it checked soon, but you can usually finish your journey", "Steady, and the car has lost power: it may be in limp mode to protect itself. Drive gently and get it checked straight away", "Flashing: often a misfire that can damage the catalytic converter. Pull over when it's safe and get help", "Red warnings for oil pressure or temperature are different. Stop as soon as it's safe and switch the engine off"],
      },
      {
        heading: "Common causes",
        list: ["An oxygen sensor or airflow sensor that's failing", "Worn spark plugs or a faulty ignition coil on a petrol car", "A blocked particulate filter or EGR valve on a diesel", "An air leak in the intake", "A loose fuel cap on some cars"],
      },
      {
        heading: "Can you just clear the light?",
        paragraphs: [
          "Clearing the code switches the light off. It doesn't fix anything, so if the fault is still there the light comes back. It also wipes information that helps find the cause.",
          "Be careful when a seller says a light 'just needs resetting'. If it were that simple, they'd have done it.",
        ],
      },
      {
        heading: "Will it fail the MOT?",
        paragraphs: ["Yes. For most modern cars, an engine management light that stays on is a major fault, which means a fail. It's cheaper to find out before the test than at it."],
      },
      {
        heading: "How it's diagnosed properly",
        paragraphs: ["A code points to an area, not always to a broken part. A sensor code can come from a damaged wire, for example. A proper check reads the codes, looks at live data and inspects the car, so you don't pay for parts you didn't need."],
      },
    ],
    service: { choiceId: "vehicle-diagnostics", name: "Full vehicle health check", price: "£75", href: "/diagnostics#vehicle-diagnostics", pitch: "We scan the car, check the live data and explain what we find in plain English, where it's parked." },
  },
  {
    slug: "how-often-should-you-service-your-car",
    title: "How often should you service your car?",
    description: "Once a year or by mileage? How to find your car's real service interval, and when you should go sooner.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 3,
    intro: "For most cars, about once a year or every 10,000 miles or so, whichever comes first. Your handbook has the exact figure for your car, and it always beats a general rule.",
    sections: [
      {
        heading: "Time or miles: whichever comes first",
        paragraphs: ["Oil ages even when the car sits still. So a car that only does 3,000 miles a year still needs its yearly service. A car that does 20,000 will need more than one."],
      },
      {
        heading: "When to service sooner",
        list: ["Mostly short trips, where the engine never fully warms up", "Lots of stop-start traffic", "Towing or carrying heavy loads", "Delivery, taxi or private hire work", "A remapped or older, high-mileage engine"],
      },
      {
        heading: "What about long-life servicing?",
        paragraphs: ["Some cars use special oil and work out their own interval, which can stretch to two years. That suits steady motorway driving. If you mainly drive in town, many mechanics suggest a yearly oil change anyway. It costs far less than an engine."],
      },
      {
        heading: "Does skipping a service matter?",
        paragraphs: ["The car won't stop the next day, which is why people put it off. But old oil protects less, filters clog and small faults go unseen. Gaps in the service history also bring the price down when you sell."],
      },
      {
        heading: "Do I have to use a main dealer?",
        paragraphs: ["No. In the UK you can have a car serviced elsewhere without losing the manufacturer's warranty, as long as the work follows the maker's schedule and uses parts of matching quality. Keep the invoices. If your car is still under warranty, check your own terms."],
      },
    ],
    service: { choiceId: "major-service", name: "Full service", price: "£169", href: "/servicing", pitch: "Oil, oil filter, air filter, cabin filter and checks, all-in for most cars, where it's parked." },
  },
  {
    slug: "interim-vs-full-service",
    title: "Interim vs full service: which does your car need?",
    description: "What's included in an interim and a full car service, how much each costs, and a simple way to choose.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 3,
    intro: "An interim service is an oil and filter change with checks. A full service does the same and adds more filters. If it's been a year or more since the last one, you probably want the full.",
    sections: [
      { heading: "What's in our interim service", list: ["New oil, up to 5 litres, to your car's spec", "New oil filter", "Safety check", "Fluid top-ups", "Service light reset"] },
      { heading: "What a full service adds", list: ["New engine air filter", "New cabin pollen filter"], after: ["Garages use these names differently, so compare the lists and not just the prices. Always ask what's included."] },
      { heading: "How to choose", list: ["High mileage and had a full service about six months ago: interim", "A year since any service: full", "Just bought a used car with no history: full, so you know where you're starting from", "Not sure when it was last done: tell us and we'll help you decide"] },
      { heading: "What costs extra", paragraphs: ["Spark plugs, a fuel filter, brake fluid and gearbox oil aren't due every year, so they're usually priced separately. If your car needs any of them, you should hear the price before the work starts."] },
      { heading: "What we charge", paragraphs: ["An interim service is £129 and a full service is £169 for most cars, with parts, labour and the visit included. Larger cars, with more than 5 litres of oil or six or more cylinders, are £169 and £219."] },
    ],
    service: { choiceId: "minor-service", name: "Interim and full servicing", price: "From £129", href: "/servicing", pitch: "All-in for most cars: parts, labour and the visit. Done while you get on with your day." },
  },
  {
    slug: "how-long-do-brake-pads-last",
    title: "How long do brake pads last?",
    description: "Why some brake pads last three times longer than others, how to check yours, and what squeaking and grinding mean.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 4,
    intro: "Anywhere from about 20,000 to 50,000 miles is common, and some go well outside that. How and where you drive matters more than the number, so it's better to check the pads than to count the miles.",
    sections: [
      { heading: "What wears them out", list: ["Town driving, with lots of stopping", "Heavier cars, including many SUVs and electric cars, though electric cars often brake with the motor", "Towing or carrying loads", "Braking late and hard", "Sticking calipers or sliders, which can wear one side much faster"] },
      { heading: "Front or back?", paragraphs: ["The front brakes usually do more of the work, so front pads tend to go first. Pads are always replaced in pairs across the car, never on one side only."] },
      {
        heading: "How to check yours",
        paragraphs: ["On many cars you can see the edge of the outer pad through the wheel. The pad is the softer material pressed against the shiny disc. New pads are around 10mm thick or more. Around 3mm, it's time to plan a change. The legal minimum for an MOT is 1.5mm, and by then you've waited too long."],
        after: ["The inner pad is harder to see and can wear differently, so a look through the wheel isn't the whole story."],
      },
      { heading: "What the noises mean", list: ["A light squeak in the morning: often surface rust, gone after a few stops", "A squeal every time you brake: many pads have a wear indicator that makes this noise when they're low", "Grinding: the pad may be worn through to metal. Drive as little as possible and get it checked straight away"] },
      { heading: "Do the discs need changing too?", paragraphs: ["Not always. Discs usually last longer than pads. They need replacing if they're below the minimum thickness stamped on them, cracked, warped or deeply grooved. Changing pads in good time is what saves the discs."] },
    ],
    service: { choiceId: "brake-pads", name: "Front brake pads, fitted", price: "From £109", href: "/brakes", pitch: "New pads, sliders cleaned and greased, discs checked and a road test, where the car is parked." },
  },
  {
    slug: "how-long-does-a-car-battery-last",
    title: "How long does a car battery last?",
    description: "Most car batteries last around four to five years. What shortens that, the warning signs, and how to make yours last longer.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 4,
    intro: "Most car batteries last around four to five years. Some manage more, but short trips and cold winters bring that down, and they often give little warning before they fail.",
    sections: [
      { heading: "What shortens a battery's life", list: ["Short trips that don't give it time to recharge", "The car standing unused for weeks", "Very hot summers, which wear a battery, and cold mornings, which show it up", "Dash cams or other electrics that draw power while it's parked", "The wrong type of battery for the car"] },
      { heading: "Signs it's on the way out", list: ["The engine turns over slowly, especially in the cold", "Stop-start has quietly stopped working", "Lights dim when you start the car", "It's needed a jump-start more than once", "It's more than five years old"] },
      { heading: "Keeps going flat? It may not be the battery", paragraphs: ["If a newer battery keeps dying, something else may be to blame: an alternator that isn't charging it, or something using power while the car is off. Have it tested before you buy another one."] },
      { heading: "How to make it last", list: ["Take a longer drive now and then, half an hour or more", "Use a smart charger if the car sits for weeks", "Switch everything off before you turn off the engine", "Have the battery tested before winter once it's about four years old"] },
      { heading: "Choosing a new one", paragraphs: ["If your car has stop-start, it needs an AGM or EFB battery. A standard one won't last in it. Many newer cars also need the new battery registered, so the car charges it correctly."] },
    ],
    service: { choiceId: "battery-replacement", name: "Stop-start battery, fitted", price: "£219", href: "/batteries", pitch: "Battery, fitting and registration for most cars, with a 3-year warranty. Standard batteries from £149." },
  },
  {
    slug: "adblue-warning-light",
    title: "AdBlue warning light: what to do before the car won't start",
    description: "What AdBlue is, why the light comes on, how to top it up safely, and what to do if the light won't go off.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 4,
    intro: "If your diesel says AdBlue is low, top it up soon. The car will usually count down the miles, and once the tank is empty and you switch off, most cars won't start again until it's refilled.",
    sections: [
      { heading: "What AdBlue does", paragraphs: ["AdBlue is a fluid used in most newer diesels to cut harmful exhaust gases. It has its own tank, separate from the fuel, and gets used up slowly as you drive."] },
      {
        heading: "How to top it up",
        list: ["Find the filler. It's often a blue cap beside the diesel filler, but on some cars it's in the boot or under the bonnet", "Buy AdBlue marked ISO 22241 from a petrol station or car parts shop", "Add as much as the handbook says. Some cars need several litres before they notice", "Wipe up spills with water, because it leaves crusty marks and can damage paint", "Switch the ignition on and give the car a few minutes to register it"],
      },
      { heading: "Never mix them up", paragraphs: ["AdBlue in the diesel tank can wreck the fuel system. If it happens, don't start the engine, and don't even switch on the ignition. Get it drained first."] },
      { heading: "Topped up but the light's still on?", list: ["The car may need a short drive to register it", "A level or quality sensor may have failed", "The pump, heater or injector may have a fault", "Old AdBlue may have formed crystals that block the system"], after: ["If there's a countdown, don't leave it. Have the fault read while the car still starts."] },
    ],
    service: { choiceId: "vehicle-diagnostics", name: "Full vehicle health check", price: "£75", href: "/diagnostics#vehicle-diagnostics", pitch: "We read the fault, check the system and tell you what's wrong before anything is replaced, at your door." },
  },
  {
    slug: "used-car-checks-before-you-buy",
    title: "Buying a used car: checks to do before you pay",
    description: "A practical checklist for viewing a used car: free online checks, what to look for on the drive, and when to walk away.",
    category: "Car care",
    published: "2026-12-28",
    readMinutes: 5,
    intro: "Most bad buys can be spotted before any money changes hands. Do the free checks at home first, then take your time at the viewing.",
    sections: [
      { heading: "Before you go, for free", list: ["Look up the MOT history on GOV.UK. Read the old advisories, not just the passes, and check the mileage goes up steadily", "Check the car's tax and basic details on GOV.UK", "In London, check the number plate against the ULEZ on the Transport for London website", "Pay for a history check to see if it's stolen, written off or still on finance"] },
      { heading: "The paperwork", list: ["See the V5C logbook, and check the details match the car and the seller's address", "Check the VIN on the car matches the logbook", "Look for service invoices, not just stamps", "Remember the V5C shows the registered keeper, not proof of ownership"] },
      { heading: "At the viewing", list: ["Ask for the engine to be cold when you arrive. A warm engine can hide a bad starter or a smoky start", "Look for panels that don't line up or paint that doesn't match", "Check the tyres match and are evenly worn", "Watch the dashboard: warning lights should come on with the ignition, then go out", "Look under the oil cap and on the ground beneath the car"] },
      { heading: "On the drive", list: ["Listen for knocks over bumps", "Brake firmly when it's safe. The car should stop straight and quietly", "Check every gear, including reverse", "Try the air con, windows and electrics", "Make sure you're insured to drive it"] },
      { heading: "When to walk away", list: ["The seller rushes you, or won't let you see it at their address", "The story changes, or the paperwork is 'on its way'", "The price is far below similar cars", "They refuse an independent inspection"] },
      { heading: "What an inspection adds", paragraphs: ["Faults can be cleared just before a viewing, and a dashboard with no lights isn't proof of a healthy car. A diagnostic scan looks at what the car's computers have stored, and a second pair of eyes isn't in love with the colour."] },
    ],
    service: { choiceId: "pre-purchase-inspection", name: "Pre-purchase inspection", price: "£99", href: "/diagnostics/pre-purchase-inspection", pitch: "We meet you at the seller's, scan the car and check it over before you hand over any money." },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

// Guides that lead to a given service page, for the "Read more" links on it
export const guidesFor = (path: string) => guides.filter((g) => g.service.href.split("#")[0].startsWith(path));
