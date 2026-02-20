import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Summit Roofing & Exteriors",
  tagline: "Denver's most trusted roofing contractor since 2005",
  description:
    "From storm damage repairs to full roof replacements, Summit Roofing delivers quality craftsmanship backed by a lifetime warranty. Licensed, bonded, and insured.",
  category: "contractor",

  phone: "(303) 555-0267",
  email: "estimates@summitroofing.com",
  address: {
    street: "7890 W Alameda Ave",
    city: "Lakewood",
    state: "CO",
    zip: "80226",
  },
  hours: {
    "Monday - Friday": "7:00 AM - 6:00 PM",
    Saturday: "8:00 AM - 4:00 PM",
    Sunday: "Emergency Only",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },

  about:
    "Summit Roofing & Exteriors has been protecting Colorado homes for nearly 20 years. Founded by Mike Torres, a third-generation roofer, we bring old-school craftsmanship to every job while using the latest materials and techniques.\n\nWe specialize in hail damage restoration, working directly with your insurance company to make the process as painless as possible. Our team of 25 certified installers handles everything from emergency tarps to complete tear-offs and replacements.\n\nEvery job comes with our Lifetime Workmanship Warranty and a commitment to leaving your property cleaner than we found it. We're A+ rated with the BBB and have over 500 five-star reviews across Google and Yelp.",

  services: [
    {
      name: "Roof Replacement",
      description:
        "Complete tear-off and replacement with premium shingles or tile. Lifetime workmanship warranty included.",
    },
    {
      name: "Storm Damage Repair",
      description:
        "Hail and wind damage assessment, insurance claim assistance, and fast repairs to protect your home.",
    },
    {
      name: "Gutters & Downspouts",
      description:
        "Seamless gutter installation, gutter guards, and downspout extensions to protect your foundation.",
    },
    {
      name: "Siding & Windows",
      description:
        "James Hardie siding, vinyl siding, and energy-efficient window installation.",
    },
    {
      name: "Free Inspections",
      description:
        "Complimentary roof inspection with detailed report and photos. No obligation, no pressure.",
      price: "FREE",
    },
    {
      name: "Emergency Repairs",
      description:
        "24/7 emergency tarping and repair service. Call anytime for immediate help after a storm.",
    },
  ],

  testimonials: [
    {
      name: "Tom & Linda R.",
      text: "After the big hail storm, Summit was on our roof within 24 hours. They handled everything with our insurance and the new roof looks amazing. Couldn't ask for better service.",
      rating: 5,
    },
    {
      name: "Jennifer W.",
      text: "Got three quotes and Summit was the most thorough and transparent. Mike personally walked me through every option. The crew was professional and finished in two days.",
      rating: 5,
    },
    {
      name: "Carlos M.",
      text: "These guys do quality work, period. Had them do our roof, gutters, and siding over the past few years. Always on time, always clean, always standing behind their work.",
      rating: 5,
    },
  ],

  theme: "modern",
  ctaText: "Get Free Estimate",
  ctaLink: "tel:+13035550267",
};
