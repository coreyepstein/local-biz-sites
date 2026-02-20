import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Peak Plumbing Co.",
  tagline: "Fast, reliable plumbing for homes and businesses",
  description:
    "Peak Plumbing Co. provides residential and commercial plumbing services across the Denver metro area. From emergency repairs to full bathroom remodels, our licensed plumbers get the job done right the first time.",
  category: "contractor",

  phone: "(303) 555-0456",
  email: "service@peakplumbingco.com",
  address: {
    street: "7720 Wadsworth Blvd",
    city: "Arvada",
    state: "CO",
    zip: "80003",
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
    "Peak Plumbing Co. was founded in 2008 by master plumber Dave Kowalski after 15 years in the trade. Dave built the company on a simple principle: show up on time, do quality work, and charge a fair price. That approach has earned us over 400 five-star reviews and a loyal base of repeat customers.\n\nWe are a team of eight licensed plumbers serving Arvada, Westminster, Wheat Ridge, Lakewood, and greater Denver. Every technician carries a fully stocked truck so most repairs can be completed in a single visit.\n\nWe offer upfront pricing with no hidden fees. Before we start any work, you will know exactly what it costs. If we are not the right fit, we will tell you that too. Our reputation matters more than any single job.",

  services: [
    {
      name: "Emergency Plumbing",
      description:
        "Burst pipes, major leaks, sewer backups, and no-water emergencies. We respond within 60 minutes, 24/7.",
    },
    {
      name: "Drain Cleaning",
      description:
        "Clogged drains, slow drains, and sewer line cleaning using professional-grade equipment. Camera inspection included.",
      price: "From $149",
    },
    {
      name: "Water Heater Service",
      description:
        "Tank and tankless water heater installation, repair, and replacement. We work with all major brands.",
    },
    {
      name: "Bathroom & Kitchen Remodel",
      description:
        "Complete plumbing rough-in and finish work for remodels. Fixture installation, re-piping, and more.",
    },
    {
      name: "Sewer Line Repair",
      description:
        "Trenchless sewer line repair and replacement. Less digging, faster repair, lower cost than traditional methods.",
    },
    {
      name: "Free Estimates",
      description:
        "Call us for a no-obligation estimate on any plumbing project. We will give you an honest assessment and upfront pricing.",
      price: "FREE",
    },
  ],

  testimonials: [
    {
      name: "Michelle W.",
      text: "Our water heater died on a Friday night and Peak had a new one installed by Saturday afternoon. Dave was professional, upfront about pricing, and cleaned up everything. Cannot recommend them enough.",
      rating: 5,
    },
    {
      name: "Greg H.",
      text: "Used Peak for a kitchen remodel and they were the most reliable contractor on the job. Showed up when they said they would, did clean work, and the price was exactly what they quoted.",
      rating: 5,
    },
    {
      name: "Amy & Jeff S.",
      text: "We have used Peak Plumbing three times now and they are consistently great. Honest, fast, and they actually answer their phone. Rare to find in a plumber.",
      rating: 5,
    },
  ],

  theme: "modern",
  ctaText: "Call for Free Estimate",
  ctaLink: "tel:+13035550456",
};
