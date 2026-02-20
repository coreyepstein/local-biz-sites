import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Casa del Sol Catering",
  tagline: "Authentic Mexican catering for every celebration",
  description:
    "Casa del Sol brings the flavors of traditional Mexican cuisine to your events. From intimate family gatherings to large corporate functions, we prepare everything fresh on-site with recipes passed down through three generations.",
  category: "restaurant",

  phone: "(720) 555-0891",
  email: "events@casadelsolcatering.com",
  address: {
    street: "12450 E Mississippi Ave",
    city: "Aurora",
    state: "CO",
    zip: "80012",
  },
  hours: {
    "Monday - Friday": "9:00 AM - 6:00 PM",
    Saturday: "8:00 AM - 8:00 PM",
    Sunday: "10:00 AM - 4:00 PM",
  },

  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },

  about:
    "Casa del Sol was founded by Chef Elena Ramirez, who learned to cook in her grandmother's kitchen in Oaxaca before bringing those recipes to Colorado in 2015. What started as weekend tamale sales at the Aurora farmers market has grown into the most requested catering company in the east metro.\n\nWe prepare everything from scratch using authentic techniques and fresh, local ingredients wherever possible. Our mole takes two days to make. Our tortillas are pressed by hand that morning. Our salsas are made in the traditional molcajete.\n\nWhether you are planning a wedding, quincea-era, corporate lunch, or backyard party, we bring the kitchen to you. Full setup, service, and cleanup included with every package.",

  services: [
    {
      name: "Full-Service Catering",
      description:
        "Complete event catering with setup, buffet service, and cleanup. Custom menus for groups of 25 to 500.",
      price: "From $22/person",
    },
    {
      name: "Taco Bar",
      description:
        "Our most popular package. Choose 3 proteins, fresh tortillas, and a full salsa and toppings bar.",
      price: "From $16/person",
    },
    {
      name: "Tamale Trays",
      description:
        "Handmade tamales in pork, chicken, or vegetarian (rajas con queso). Minimum order of 2 dozen per flavor.",
      price: "$36/dozen",
    },
    {
      name: "Corporate Lunch Delivery",
      description:
        "Individually boxed or family-style platters delivered to your office. Perfect for meetings and team lunches.",
      price: "From $14/person",
    },
    {
      name: "Wedding Packages",
      description:
        "Full wedding catering with appetizer hour, entree service, and late-night taco bar option. Tastings included.",
    },
  ],

  testimonials: [
    {
      name: "Angela M.",
      text: "Elena catered our wedding and it was the highlight of the night. Our guests could not stop talking about the food. The mole was life-changing. We have already booked her for our anniversary party.",
      rating: 5,
    },
    {
      name: "Derek F.",
      text: "We use Casa del Sol for our company events at least once a month. The taco bar is always a hit and the team is professional and punctual. Best corporate catering in the Denver area.",
      rating: 5,
    },
    {
      name: "Luz & Carlos P.",
      text: "Growing up in Mexico, I know real Mexican food. Elena's cooking is the real thing. Her tamales remind me of my grandmother's and the service is always beautiful.",
      rating: 5,
    },
  ],

  theme: "warm",
  ctaText: "Request a Quote",
  ctaLink: "tel:+17205550891",
};
