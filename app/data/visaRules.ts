export const visaRules = [
  {
    passport: "United States",
    destination: "Japan",
    requirement: "Visa-Free",
    duration: "90 days",
    documents: ["Valid US Passport", "Return flight ticket", "Proof of accommodation"],
    notes: "No visa required for tourism or business stays up to 90 days."
  },
  {
    passport: "India",
    destination: "Japan",
    requirement: "eVisa / Traditional Visa Required",
    duration: "30 days (eVisa)",
    documents: ["Valid Indian Passport", "Recent photograph", "Flight itinerary", "Proof of funds"],
    notes: "Indian citizens must apply for an eVisa or visit the Japanese embassy for a tourist visa."
  },
  {
    passport: "United States",
    destination: "France",
    requirement: "Visa-Free (Schengen)",
    duration: "90 days within 180 days",
    documents: ["Valid US Passport (valid for 3 months beyond stay)", "Proof of accommodation"],
    notes: "US citizens do not need a visa for short tourist trips to the Schengen area."
  },
  {
    passport: "India",
    destination: "France",
    requirement: "Schengen Visa Required",
    duration: "Varies (usually up to 90 days)",
    documents: ["Valid Indian Passport", "Schengen Visa application", "Travel insurance (€30,000 coverage)", "Bank statements"],
    notes: "You must apply at the French embassy or consulate before travel."
  },
  {
    passport: "United States",
    destination: "Australia",
    requirement: "Electronic Travel Authority (ETA)",
    duration: "90 days",
    documents: ["Valid US Passport", "ETA approval"],
    notes: "Apply for an ETA online through the official Australian ETA app before departure."
  },
  {
    passport: "India",
    destination: "Australia",
    requirement: "Visitor Visa (Subclass 600)",
    duration: "Up to 3 months",
    documents: ["Valid Indian Passport", "Visa application form", "Financial proof", "Health insurance"],
    notes: "You must apply online through the Australian Department of Home Affairs."
  }
];

// A list of countries for the dropdown menu based on our available data
export const availablePassports = ["United States", "India"];
export const availableDestinations = ["Japan", "France", "Australia"];