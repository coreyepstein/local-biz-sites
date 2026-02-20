import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Evergreen Auto Repair",
  tagline: "Honest auto care you can count on",
  description:
    "Evergreen Auto Repair is a family-owned shop in Lakewood serving the Denver metro area. We handle everything from oil changes to engine rebuilds with transparent pricing and no surprise charges.",
  category: "auto-shop",

  phone: "(303) 555-0723",
  email: "service@evergreenautolakewood.com",
  address: {
    street: "6845 W Colfax Ave",
    city: "Lakewood",
    state: "CO",
    zip: "80214",
  },
  hours: {
    "Monday - Friday": "7:30 AM - 5:30 PM",
    Saturday: "8:00 AM - 1:00 PM",
    Sunday: "Closed",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },

  about:
    "Evergreen Auto Repair was started by Tony and Maria Espinoza in 2012 after Tony spent 20 years working at dealerships and decided it was time to do things differently. No upselling, no unnecessary repairs, no jargon. Just honest diagnosis and quality work at a fair price.\n\nWe are an ASE-certified shop equipped to handle domestic and import vehicles of all makes and models. Our team of five technicians has over 60 years of combined experience, and we stand behind every repair with a 24-month warranty.\n\nWe treat every car like it belongs to someone in our family. That is not marketing talk -- it is how we have built a loyal customer base that keeps coming back and referring their friends.",

  services: [
    {
      name: "Oil Change & Maintenance",
      description:
        "Synthetic and conventional oil changes, fluid top-offs, filter replacements, and multi-point inspections.",
      price: "From $39.99",
    },
    {
      name: "Brake Service",
      description:
        "Brake pad replacement, rotor resurfacing, caliper repair, and brake fluid flush. Free brake inspection included.",
    },
    {
      name: "Engine Diagnostics",
      description:
        "Check engine light on? We use OBD-II and factory-level scan tools to pinpoint the issue before recommending any work.",
      price: "$49.99 diagnostic fee",
    },
    {
      name: "Transmission Service",
      description:
        "Fluid exchange, filter replacement, and full transmission rebuild. We work on both automatic and manual transmissions.",
    },
    {
      name: "AC & Heating",
      description:
        "AC recharge, compressor repair, heater core replacement, and full climate system diagnostics.",
    },
    {
      name: "Pre-Purchase Inspection",
      description:
        "Thinking about buying a used car? We will give you an honest, thorough inspection before you commit.",
      price: "$89",
    },
  ],

  testimonials: [
    {
      name: "Brian T.",
      text: "These guys are the real deal. Took my truck in expecting a huge bill and Tony showed me it was just a $40 sensor. No upsell, no pressure. Found my mechanic for life.",
      rating: 5,
    },
    {
      name: "Sandra K.",
      text: "Finally a shop I trust. They always explain what they are doing and why. I have sent my mom, my sister, and three coworkers here. Everyone raves about them.",
      rating: 5,
    },
    {
      name: "James R.",
      text: "Had a transmission issue that two other shops could not figure out. Evergreen diagnosed it in one day and had my car back in three. Fair price, excellent work.",
      rating: 5,
    },
  ],

  theme: "modern",
  ctaText: "Schedule Service",
  ctaLink: "tel:+13035550723",
};
