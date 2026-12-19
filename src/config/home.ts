// Static homepage content taken from the catalogue (editing these texts in the admin is deferred).

export const trustPoints = [
  { icon: 'tube', text: 'Type 1 glass HPLC & GC vials' },
  { icon: 'target', text: 'PTFE / silicone septa — bonded & non-bonded' },
  { icon: 'badge', text: 'Class-A & Class-B glassware with certification' },
  { icon: 'layers', text: 'Leading brands under one roof' },
] as const

export const whoWeAre =
  'Shree Pure Chem (SPC) is a chromatography consumables and analytical laboratory consumables manufacturer, supplier and distributor based in Vadodara, Gujarat, India. We deal with a wide range of HPLC / GC columns and consumables of various leading brands under one roof.'

/** Featured product block (catalogue pages 7–8). The 99% statement is confirmed by the client. */
export const featuredSafetyCan = {
  title: 'HPLC Solvent Waste Safety Can & Cap',
  summary:
    'An organised containment for HPLC solvent waste with activated carbon exhaust filters — an efficient way to collect waste and dispose of volatile vapours.',
  points: [
    'Filters system against harmful vapours',
    'Allows 99 percent of the volatile vapours to be trapped in its exhaust filters',
    'Capillary fixations with PFA fittings',
    'Several systems can be connected to 1 container',
    'Different size containers compatible to any space condition',
    '360° freely rotatable body · PP fittings · blind plugs',
  ],
}

export const howToOrder = [
  { title: 'Browse the catalogue', text: 'Explore our product categories.' },
  { title: 'Send an enquiry', text: 'Via the form, phone or WhatsApp.' },
  { title: 'Receive a quotation', text: 'Our team gets back to you.' },
]
