import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Wild Bloom Florals",
  tagline: "Seasonal flowers, naturally arranged",
  description:
    "Wild Bloom Florals is a boutique flower studio in Boulder specializing in seasonal, locally-sourced arrangements for weddings, events, and everyday moments. Every stem is chosen with intention.",
  category: "florist",

  phone: "(720) 555-0612",
  email: "hello@wildbloomflorals.com",
  address: {
    street: "1750 13th St, Suite B",
    city: "Boulder",
    state: "CO",
    zip: "80302",
  },
  hours: {
    "Tuesday - Friday": "10:00 AM - 6:00 PM",
    Saturday: "9:00 AM - 4:00 PM",
    "Sunday - Monday": "Closed",
  },

  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },

  about:
    "Wild Bloom started when founder Megan Cho left a corporate marketing career in 2019 to pursue her lifelong passion for flowers. After a year apprenticing at farms and studios across Colorado, she opened a small workshop on 13th Street with one table, a cooler, and a dream.\n\nToday Wild Bloom is known for its natural, garden-inspired style that celebrates each season. We source from Colorado farms whenever possible and never use dyed flowers or synthetic greenery. Our arrangements are designed to look like they were just gathered from a meadow.\n\nWe work with brides, event planners, restaurants, and anyone who believes a beautiful arrangement can change the energy of a room. Custom orders are our specialty, and no event is too small.",

  services: [
    {
      name: "Wedding Florals",
      description:
        "Bridal bouquet, bridesmaids, boutonnieres, centerpieces, ceremony arch, and reception decor. Full consultation and setup included.",
      price: "From $2,500",
    },
    {
      name: "Event Arrangements",
      description:
        "Centerpieces, installations, and decor for corporate events, galas, dinners, and private parties.",
    },
    {
      name: "Weekly Subscriptions",
      description:
        "Fresh seasonal arrangements delivered to your home or office every week. The easiest way to keep your space beautiful.",
      price: "From $45/week",
    },
    {
      name: "Custom Bouquets",
      description:
        "One-of-a-kind arrangements for birthdays, anniversaries, sympathy, or just because. Same-day delivery available.",
      price: "From $55",
    },
    {
      name: "Workshop Classes",
      description:
        "Monthly hands-on workshops where you learn to design your own seasonal arrangement. Wine included.",
      price: "$85/person",
    },
  ],

  testimonials: [
    {
      name: "Kelsey & Ryan B.",
      text: "Megan did our wedding flowers and they were beyond anything we imagined. Every arrangement felt so natural and romantic. Our guests kept asking who the florist was. She is an artist.",
      rating: 5,
    },
    {
      name: "Julia H.",
      text: "I have a weekly subscription and it is my favorite thing about my apartment. The flowers are always different and always gorgeous. Megan has such an eye for color and texture.",
      rating: 5,
    },
    {
      name: "Terri P.",
      text: "Took the workshop class as a girls night activity and we all loved it. Megan is a great teacher, the space is lovely, and we each went home with a beautiful arrangement. Already signed up for the next one.",
      rating: 5,
    },
  ],

  theme: "clean",
  ctaText: "Order Flowers",
  ctaLink: "tel:+17205550612",
};
