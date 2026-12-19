// Company details — all values taken from the Shree Pure Chem catalogue (pages 1 & 11).

export type Office = {
  label: string;
  lines: string[];
  locality: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
  mapQuery: string;
  /** Shown as the embedded Google Map on the Contact page (client decision: Head Office only). */
  showMap?: boolean;
};

export type Phone = { display: string; tel: string };

export const company = {
  name: "Shree Pure Chem",
  shortName: "SPC",
  tagline: "Quality is our Signature!!",
  secondaryTagline: "Quality is our Priority",
  description:
    "Manufacturer, supplier and distributor of chromatography and analytical laboratory consumables based in Vadodara, Gujarat, India.",
  email: "shreepurechem@gmail.com",
  phones: [
    { display: "+91 98792 98727", tel: "+919879298727" },
    { display: "+91 98984 11392", tel: "+919898411392" },
    { display: "+91 79849 24102", tel: "+917984924102" },
  ] satisfies Phone[],
  // WhatsApp number confirmed by the client on 2026-12-14.
  whatsapp: { display: "+91 98792 98727", number: "919879298727" },
  offices: [
    {
      label: "Head Office",
      lines: ["102, Facet Square,", "Opp. Rajpath Complex,"],
      locality: "Bhayli",
      city: "Vadodara",
      region: "Gujarat",
      country: "India",
      mapQuery: "Facet Square, Bhayli, Vadodara, Gujarat",
      showMap: true,
    },
    {
      label: "Registered Office",
      lines: [
        "GF-48, The Earth Infinity,",
        "Opp. BAPS Swaminarayan Temple,",
        "Near Pragati School,",
      ],
      locality: "Bhayli",
      city: "Vadodara",
      region: "Gujarat",
      postalCode: "391410",
      country: "India",
      mapQuery: "The Earth Infinity, Bhayli, Vadodara, Gujarat 391410",
    },
  ] satisfies Office[],
  // "We are manufactures of all types for …" — catalogue page 1
  manufactures: [
    "Glass vials",
    "PP vials",
    "Storage vials",
    "PE plugs",
    "Aluminium crimp caps (head space) with PTFE / silicone septa",
    "Blue screw caps with PTFE / silicone septa, bonded & non-bonded",
    "PEEK ferrules",
    "PEEK tubing",
    "Disposable syringe / membrane filters",
  ],
} as const;

export const primaryPhone = company.phones[0];

