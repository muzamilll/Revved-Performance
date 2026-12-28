import { SiteData } from "../types";

export const site: SiteData = {
  name: "Revved Performance",
  baseTown: "Ilford",
  // Shown as text wherever the number appears, written exactly as on the Google Business Profile
  phoneDisplay: "07999 200655",
  // Opening hours, kept identical to the Google Business Profile
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "07:00", closes: "23:59" },
  // Hours as written in page copy: 7am to midnight, confirmed 28 Dec 2026. Keep this, the
  // structured openingHours above and the Google Business Profile the same.
  hoursDisplay: "7am to midnight",
  serviceAreaSummary: "East London & Essex",
  homeTitle: "Revved Performance: Mobile Mechanic & Remapping, East London",
  homeDescription: "We come to you: batteries, servicing, brakes and diagnostics across East London & Essex, 7am to midnight. ECU remapping by a Top Gear Tuning agent.",
  deleteServiceDisclaimer: "This modification may affect your vehicle's road-legality, insurance, or warranty. It's your responsibility to check before going ahead — get advice if you're unsure.",
  // Required disclosure for a limited company (Companies Act trading disclosures)
  company: {
    legalName: "Revved Performance Ltd",
    number: "17481621",
    registeredIn: "England & Wales",
    registeredOffice: "5 Broadway Chambers, 1 Cranbrook Road, Ilford, England, IG1 4DU"
  },
  social: {
    instagram: "https://www.instagram.com/revved_performance",
    facebook: "https://www.facebook.com/share/1CFUqmHgYo/",
    email: "info@revved.uk"
  }
};
